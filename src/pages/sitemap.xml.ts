import { pages } from '../lib/pages.ts';
import { address } from '../lib/site.ts';
import { sitemap } from '../lib/text.ts';

export const GET = () =>
	new Response(sitemap(address, pages), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
