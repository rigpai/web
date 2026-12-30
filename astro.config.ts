import { defineConfig } from 'astro/config';
import site from './site.json' with { type: 'json' };

// The path the site is served under: `/` at rigp.ai, and `/web/` at the test address. The deploy workflow asks GitHub
// Pages which one applies, so setting the custom domain needs no change here.
const base = process.env.SITE_BASE ?? '/';
if (!/^\/([^/]+\/)*$/.test(base))
	throw new Error(`SITE_BASE is "${base}". It has to start and end with a slash, such as / or /web/.`);

export default defineConfig({
	site: site.address,
	base,
	// A page has one address, and it ends with a slash. GitHub Pages redirects the address without one.
	trailingSlash: 'always',
	output: 'static',
	build: { format: 'directory', inlineStylesheets: 'never' },
	devToolbar: { enabled: false },
	// Every font and image stays a file of this site, and none becomes a `data:` address inside a page.
	vite: { build: { assetsInlineLimit: 0 } },
});
