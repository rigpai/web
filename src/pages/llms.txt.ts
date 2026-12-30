import { pages } from '../lib/pages.ts';
import { address } from '../lib/site.ts';
import { llms } from '../lib/text.ts';
import { tools } from '../lib/tools.ts';

export const GET = () =>
	new Response(llms(address, pages, tools), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
