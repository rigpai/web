// The files that programs read: robots.txt, sitemap.xml and llms.txt.
import type { Page } from './pages.ts';
import type { Tool } from './tools.ts';

interface Site {
	address: string;
	launched: boolean;
}

/** Before launch, crawlers are asked to stay away. Each page also says `noindex`, which is what works at the test address. */
export function robots({ address, launched }: Site): string {
	if (!launched) return 'User-agent: *\nDisallow: /\n';
	return `User-agent: *\nAllow: /\n\nSitemap: ${address}/sitemap.xml\n`;
}

export function sitemap(address: string, pages: Page[]): string {
	const entries = pages.map(({ path }) => `  <url><loc>${address}${path}</loc></url>`);
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}

/** A short guide for agents, in the format of llmstxt.org. */
export function llms(address: string, pages: Page[], tools: Tool[]): string {
	const toolLines = tools.map((tool) => {
		const where = tool.page ? `${address}${tool.page}` : (tool.links.site ?? tool.links.source);
		return `- [${tool.name}](${where}): ${tool.description} Status: ${tool.status}.`;
	});
	const pageLines = pages
		.filter(({ path }) => path !== '/' && !tools.some((tool) => tool.page === path))
		.map(({ path, title, description }) => `- [${title.replace(/ · RigpAI$/, '')}](${address}${path}): ${description}`);
	return [
		'# RigpAI',
		'',
		'> RigpAI (say "rig-pie") makes open-source tools for people and AI agents who work together. This site says what the tools are and where each one lives.',
		'',
		'## Tools',
		'',
		...toolLines,
		'',
		'## Pages',
		'',
		...pageLines,
		'',
	].join('\n');
}
