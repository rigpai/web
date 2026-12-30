// Takes a picture of every page at a phone and a desktop width, in light and in dark, and of the keyboard's focus
// on the home page. Writes them to screenshots/, with one sheet per page. Run `mise run build` first.
//
// usage: node scripts/screenshots.ts
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { pages } from '../src/lib/pages.ts';
import { serve } from '../test/site/serve.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'screenshots');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const site = await serve(join(root, 'dist/root'), '/');
const browser = await chromium.launch();
const widths = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };
const shown = [...pages.map((page) => page.path), '/no/such/page/'];
const fileName = (path: string) => (path === '/' ? 'home' : path.replaceAll('/', ' ').trim().replaceAll(' ', '-'));

for (const path of shown) {
	const shots: string[] = [];
	for (const [size, viewport] of Object.entries(widths)) {
		for (const colorScheme of ['light', 'dark'] as const) {
			const context = await browser.newContext({ viewport, colorScheme, deviceScaleFactor: 2 });
			const page = await context.newPage();
			await page.goto(site.origin + path);
			await page.evaluate(() => document.fonts.ready);
			const file = `${fileName(path)}-${size}-${colorScheme}.png`;
			await page.screenshot({ path: join(out, file), fullPage: true });
			shots.push(file);
			await context.close();
		}
	}
	await sheet(`sheet-${fileName(path)}.png`, shots);
}

// The keyboard alone: each press of Tab on the home page, with the focus ring showing.
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
const page = await context.newPage();
await page.goto(site.origin);
await page.evaluate(() => document.fonts.ready);
const stops: string[] = [];
const focusShots: string[] = [];
for (let press = 1; press <= 20; press++) {
	await page.keyboard.press('Tab');
	const label = await page.evaluate(() => {
		const element = document.activeElement;
		if (!element || element === document.body) return null;
		return `${element.tagName.toLowerCase()}: ${element.getAttribute('aria-label') ?? element.textContent?.trim().slice(0, 40) ?? ''}`;
	});
	if (label === null) break;
	stops.push(`${press}. ${label}`);
	if (press <= 4) {
		const file = `keyboard-${press}.png`;
		await page.screenshot({ path: join(out, file), clip: { x: 0, y: 0, width: 1280, height: 620 } });
		focusShots.push(file);
	}
}
writeFileSync(join(out, 'keyboard-order.txt'), `${stops.join('\n')}\n`);
await context.close();
await sheet('sheet-keyboard.png', focusShots, 620);

await browser.close();
await site.close();
console.log(`Wrote ${out}\n\nThe order of Tab on the home page:\n${stops.join('\n')}`);

/** One picture that shows several, side by side, each scaled to the same height. */
async function sheet(file: string, shots: string[], height = 900) {
	const images = shots.map((shot) => `<figure><figcaption>${shot}</figcaption><img src="${shot}"></figure>`).join('');
	const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;display:inline-flex;gap:16px;align-items:flex-start;background:#777;font:12px system-ui}figure{margin:0}figcaption{color:#fff;margin-bottom:6px}img{display:block;height:${height}px;object-fit:cover;object-position:top}</style>${images}`;
	writeFileSync(join(out, 'sheet.html'), html);
	const sheetPage = await browser.newPage();
	await sheetPage.goto(`file://${join(out, 'sheet.html')}`);
	await sheetPage.locator('body').screenshot({ path: join(out, file) });
	await sheetPage.close();
	rmSync(join(out, 'sheet.html'));
}
