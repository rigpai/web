import { address, launched } from '../lib/site.ts';
import { robots } from '../lib/text.ts';

export const GET = () =>
	new Response(robots({ address, launched }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
