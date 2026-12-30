// Asks every other site that a page links to whether the address still answers. It runs weekly and by hand, and
// never on a pull request, so that someone else's outage cannot block a merge. Run `mise run build` first.
//
// usage: node scripts/external-links.ts
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import settings from '../site.json' with { type: 'json' };

const dir = fileURLToPath(new URL('../dist/root', import.meta.url));

/** Every address on another site that a built page links to. The site's own address is not live before launch. */
export function externalLinks(html: string, own: string): string[] {
	const found = [...html.matchAll(/\shref="(https?:\/\/[^"]+)"/g)].map((match) => match[1] as string);
	return found.filter((url) => url !== own && !url.startsWith(`${own}/`)).map((url) => url.split('#')[0] as string);
}

async function answers(url: string): Promise<string | undefined> {
	let problem = '';
	for (let attempt = 1; attempt <= 3; attempt++) {
		try {
			const response = await fetch(url, {
				headers: { 'User-Agent': 'link-check', Accept: 'text/html,*/*' },
				redirect: 'follow',
				signal: AbortSignal.timeout(20_000),
			});
			if (response.ok) return undefined;
			problem = `status ${response.status}`;
			// Only a busy or broken server is worth asking again.
			if (response.status !== 429 && response.status < 500) return problem;
		} catch (error) {
			problem = error instanceof Error ? error.message : String(error);
		}
		await new Promise((resolve) => setTimeout(resolve, attempt * 5000));
	}
	return problem;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const pages = readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.html'));
	const links = new Map<string, string>();
	for (const page of pages)
		for (const url of externalLinks(readFileSync(join(dir, page), 'utf8'), settings.address)) links.set(url, page);

	let broken = 0;
	for (const [url, page] of links) {
		const problem = await answers(url);
		console.log(`${problem ? 'BROKEN' : 'ok    '} ${url}${problem ? ` (${problem}, linked from ${page})` : ''}`);
		if (problem) broken++;
	}
	console.log(`\n${links.size} links to other sites, ${broken} broken.`);
	if (broken > 0) process.exit(1);
}
