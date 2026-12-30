import { expect, test } from 'vitest';
import { pages } from '../../src/lib/pages.ts';
import { canonical } from '../../src/lib/site.ts';
import { llms, robots, sitemap } from '../../src/lib/text.ts';
import { tool, tools } from '../../src/lib/tools.ts';

const https = /^https:\/\/[^\s]+$/;

test('every tool has a name, a description, a status and a link to its source', () => {
	expect(tools.length).toBeGreaterThan(0);
	for (const entry of tools) {
		expect(entry.id).toMatch(/^[a-z][a-z0-9-]*$/);
		for (const field of [entry.name, entry.status, entry.description]) expect(field.trim()).not.toBe('');
		for (const link of Object.values(entry.links)) expect(link).toMatch(https);
		expect(entry.links.source).toMatch(https);
	}
	expect(new Set(tools.map((entry) => entry.id)).size).toBe(tools.length);
});

test('a tool that names a page of its own has that page', () => {
	const named = tools.flatMap((entry) => (entry.page ? [entry.page] : []));
	expect(pages.map((page) => page.path)).toEqual(expect.arrayContaining(named));
});

test('asking for a tool that is not listed fails', () => {
	expect(() => tool('no-such-tool')).toThrow('no tool with the id');
});

test('every page has its own path, title and description', () => {
	for (const field of ['path', 'title', 'description'] as const)
		expect(new Set(pages.map((page) => page[field])).size).toBe(pages.length);
	for (const page of pages) {
		expect(page.path).toMatch(/^\/([a-z0-9-]+\/)*$/);
		expect(canonical(page.path)).toBe(`https://rigp.ai${page.path}`);
		expect(page.description.length).toBeLessThanOrEqual(160);
	}
});

test('before launch, robots.txt asks crawlers to stay away', () => {
	expect(robots({ address: 'https://rigp.ai', launched: false })).toBe('User-agent: *\nDisallow: /\n');
});

test('after launch, robots.txt allows crawlers and names the sitemap', () => {
	const text = robots({ address: 'https://rigp.ai', launched: true });
	expect(text).toContain('Allow: /');
	expect(text).not.toContain('Disallow');
	expect(text).toContain('Sitemap: https://rigp.ai/sitemap.xml');
});

test('the sitemap lists every page once, on the main domain', () => {
	const found = [...sitemap('https://rigp.ai', pages).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
	expect(found).toEqual(pages.map((page) => canonical(page.path)));
});

test('llms.txt names every tool and every other page', () => {
	const text = llms('https://rigp.ai', pages, tools);
	for (const entry of tools) expect(text).toContain(`[${entry.name}]`);
	expect(text).toContain('(https://rigp.ai/about/)');
	expect(text).toContain('(https://rigp.ai/privacy/)');
});
