// Opens both builds in a browser, as a visitor would, and checks what the README promises about every page.
// Run `mise run build` first.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AxeBuilder } from '@axe-core/playwright';
import { type Browser, chromium, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import settings from '../../site.json' with { type: 'json' };
import { pages } from '../../src/lib/pages.ts';
import { type Served, serve } from './serve.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));
const builds = [
	{ name: 'rigp.ai', dir: join(root, 'dist/root'), base: '/' },
	{ name: 'the test address', dir: join(root, 'dist/test'), base: '/web/' },
];
const main = 'https://rigp.ai';
/** An address with no page, deep enough to catch a link that only works beside the home page. */
const nowhere = 'no/such/page/';

let browser: Browser;
beforeAll(async () => {
	browser = await chromium.launch();
});
afterAll(() => browser.close());

describe.each(builds)('the site built for $name', ({ dir, base }) => {
	if (!existsSync(dir)) throw new Error(`${dir} is missing. Run \`mise run build\` first.`);
	const files = readdirSync(dir, { recursive: true, encoding: 'utf8' });
	const html = files.filter((file) => file.endsWith('.html'));
	/** Each page's path, such as `/about/`, from its file. */
	const paths = html.filter((file) => file !== '404.html').map((file) => `/${file.replace(/index\.html$/, '')}`);
	const read = (path: string) => readFileSync(join(dir, path, path.endsWith('/') ? 'index.html' : ''), 'utf8');
	const canonicals = (text: string) => [...text.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);

	let site: Served;
	beforeAll(async () => {
		site = await serve(dir, base);
	});
	afterAll(() => site.close());

	/** Opens a page of the site, or the "not found" page for a path that has none. */
	async function open(path: string, options: Parameters<Browser['newContext']>[0] = {}) {
		const context = await browser.newContext(options);
		const page = await context.newPage();
		const requests: string[] = [];
		page.on('request', (request) => requests.push(request.url()));
		const response = await page.goto(site.origin + base + path.slice(1));
		await page.evaluate(() => document.fonts.ready);
		return { page, requests, status: response?.status(), close: () => context.close() };
	}
	const everywhere = [...paths, `/${nowhere}`];

	test('it has every page in the list, each as index.html in a folder of its own', () => {
		expect(paths.toSorted()).toEqual(pages.map((page) => page.path).toSorted());
		expect(html).toContain('404.html');
	});

	test('no page ships JavaScript', () => {
		expect(files.filter((file) => /\.(m?js|map)$/.test(file))).toEqual([]);
		for (const file of html) {
			const text = readFileSync(join(dir, file), 'utf8');
			expect(text, file).not.toMatch(/<script|javascript:|\son[a-z]+=/i);
		}
	});

	test('every page has one address, on the main domain, and no two pages share one', () => {
		const all = paths.map((path) => canonicals(read(path)));
		expect(all).toEqual(paths.map((path) => [main + path]));
		expect(new Set(all.flat()).size).toBe(paths.length);
		// The "not found" page answers for every address without a page, so it names none.
		expect(canonicals(read('/404.html'))).toEqual([]);
		expect(read('/404.html')).toContain('<meta name="robots" content="noindex">');
	});

	test('pages and robots.txt ask search engines to stay away until launch, and not after it', () => {
		const { launched } = settings;
		for (const path of paths) {
			expect(read(path).includes('<meta name="robots" content="noindex">'), path).toBe(!launched);
		}
		const robots = read('/robots.txt');
		expect(robots.includes('Disallow: /'), 'robots.txt disallows').toBe(!launched);
		expect(robots.includes(`Sitemap: ${main}/sitemap.xml`), 'robots.txt names the sitemap').toBe(launched);
	});

	test('every page names the picture for a shared link, on the main domain, and an icon for a home screen', () => {
		/** The width and height that a PNG file states. */
		const size = (file: string) => {
			const png = readFileSync(join(dir, file));
			return [png.readUInt32BE(16), png.readUInt32BE(20)];
		};
		const content = (text: string, property: string) =>
			text.match(new RegExp(`<meta property="${property}" content="([^"]*)"`))?.[1];
		for (const file of html) {
			const text = readFileSync(join(dir, file), 'utf8');
			// Another site fetches the picture, so its address is whole, and never under the test address's path.
			const picture = content(text, 'og:image') ?? '';
			expect(picture, file).toMatch(/^https:\/\/rigp\.ai\/_astro\/social\.[\w-]+\.png$/);
			expect(size(new URL(picture).pathname), file).toEqual([1200, 630]);
			expect([content(text, 'og:image:width'), content(text, 'og:image:height')], file).toEqual(['1200', '630']);
			expect(text, file).toContain('<meta name="twitter:card" content="summary_large_image">');
			// A phone fetches the icon from the page it is on, so this one is a path, under the base.
			const icon = text.match(/<link rel="apple-touch-icon" href="([^"]*)"/)?.[1] ?? '';
			expect(icon.startsWith(`${base}_astro/app-icon-180.`), `${file}: ${icon}`).toBe(true);
			expect(size(icon.slice(base.length)), file).toEqual([180, 180]);
		}
	});

	test('the sitemap lists the same addresses', () => {
		const listed = [...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
		expect(listed.toSorted()).toEqual(paths.map((path) => main + path).toSorted());
	});

	test('a missing address gets the "not found" page, with status 404', async () => {
		const { page, status, close } = await open(`/${nowhere}`);
		expect(status).toBe(404);
		expect(await page.textContent('h1')).toBe('This page does not exist');
		await close();
	});

	test.each(['light', 'dark'] as const)('in %s, the main action responds without JavaScript', async (colorScheme) => {
		const { page, close } = await open('/', { colorScheme, javaScriptEnabled: false, reducedMotion: 'reduce' });
		try {
			const action = page.getByRole('link', { name: 'Try yidam' });
			const colours = () =>
				action.evaluate((el) => {
					const { backgroundColor, color } = getComputedStyle(el);
					return { backgroundColor, color };
				});
			const rest = await colours();
			await action.hover();
			const hover = await colours();
			await page.mouse.down();
			const press = await colours();
			expect(new Set([rest.backgroundColor, hover.backgroundColor, press.backgroundColor]).size).toBe(3);
			expect(hover.color).toBe(rest.color);
			expect(press.color).toBe(rest.color);
		} finally {
			await close();
		}
	});

	test.each(['light', 'dark'] as const)('in %s, no page asks another site for anything', async (colorScheme) => {
		for (const path of everywhere) {
			const { requests, close } = await open(path, { colorScheme });
			expect(requests.length, path).toBeGreaterThan(1);
			expect(
				requests.filter((url) => !url.startsWith(site.origin + base)),
				path,
			).toEqual([]);
			await close();
		}
	});

	test.each(['light', 'dark'] as const)('in %s, axe finds no accessibility problem', async (colorScheme) => {
		for (const path of everywhere) {
			const { page, close } = await open(path, { colorScheme });
			const { violations } = await new AxeBuilder({ page }).analyze();
			const found = violations.flatMap(({ id, nodes }) => nodes.map((node) => `${id}: ${node.target.join(' ')}`));
			expect(found, path).toEqual([]);
			await close();
		}
	});

	test('nothing is wider than a narrow phone', async () => {
		for (const path of everywhere) {
			const { page, close } = await open(path, { viewport: { width: 320, height: 640 } });
			expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
			await close();
		}
	});

	test('the first press of Tab reaches a link that skips to the content', async () => {
		for (const path of everywhere) {
			const { page, close } = await open(path);
			await page.keyboard.press('Tab');
			expect(await page.evaluate(() => document.activeElement?.textContent), path).toBe('Skip to the content');
			await page.keyboard.press('Enter');
			expect(new URL(page.url()).hash, path).toBe('#content');
			await close();
		}
	});

	test('every link to this site, and every anchor, leads somewhere', async () => {
		const targets = new Map<string, string>();
		for (const path of everywhere) {
			const { page, close } = await open(path);
			const { elsewhere, missingHere } = await internalAddresses(page);
			expect(missingHere, `anchors on ${path} that lead nowhere`).toEqual([]);
			for (const url of elsewhere) targets.set(url, path);
			await close();
		}
		expect(targets.size).toBeGreaterThan(paths.length);
		for (const [url, from] of targets) {
			const where = `${url.slice(site.origin.length)}, linked from ${from}`;
			expect(url.startsWith(site.origin + base), `${where}: outside the path this site is served under`).toBe(true);
			const { pathname, hash } = new URL(url);
			expect(pathname, `${where}: a page is linked by its address, which ends with a slash`).not.toMatch(
				/(index\.html|\/[^./]+)$/,
			);
			// 200 and nothing else: a redirect would mean that the link is not the page's one address.
			const response = await fetch(url, { redirect: 'manual' });
			expect(response.status, where).toBe(200);
			const anchor = hash ? ` id="${hash.slice(1)}"` : '';
			expect(await response.text(), where).toContain(anchor);
		}
	});
});

/**
 * Every address on the page's own host that the page links to or loads, and every anchor on the page itself that
 * has no target there. The "not found" page has no address to fetch, so its own anchors are looked up in place.
 */
function internalAddresses(page: Page): Promise<{ elsewhere: string[]; missingHere: string[] }> {
	return page.evaluate(() => {
		const elsewhere: string[] = [];
		const missingHere: string[] = [];
		const note = (value: string | null | undefined) => {
			if (!value) return;
			if (value.startsWith('#')) {
				if (!document.getElementById(value.slice(1))) missingHere.push(value);
				return;
			}
			const url = new URL(value, document.baseURI);
			if (url.origin === location.origin) elsewhere.push(url.href);
		};
		for (const element of document.querySelectorAll('[href], [src], [srcset]')) {
			note(element.getAttribute('href'));
			note(element.getAttribute('src'));
			for (const candidate of (element.getAttribute('srcset') ?? '').split(',')) note(candidate.trim().split(/\s+/)[0]);
		}
		return { elsewhere, missingHere };
	});
}
