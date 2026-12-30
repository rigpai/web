// Compares the committed copy of the design system with the release it came from.
//
// vendor/rigpai/SHA256SUMS came with the release and lists a checksum for each file. vendor/rigpai.lock.json records
// the checksum of that list, so that editing a file and its line in the list together is noticed too.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const sha256 = (path: string) => createHash('sha256').update(readFileSync(path)).digest('hex');

function filesUnder(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true, recursive: true })
		.filter((entry) => !entry.isDirectory())
		.map((entry) => relative(dir, join(entry.parentPath, entry.name)))
		.toSorted();
}

/** Every way `dir` differs from the release. An empty list means it is unchanged. */
export function differences(dir: string, sumsSha256: string): string[] {
	const sums = join(dir, 'SHA256SUMS');
	const found: string[] = [];
	if (sha256(sums) !== sumsSha256) found.push('SHA256SUMS is not the list that the release published');

	const expected = new Map<string, string>();
	for (const line of readFileSync(sums, 'utf8').split('\n').filter(Boolean)) {
		const [hash, path] = line.split(/\s+/, 2);
		if (hash && path) expected.set(path, hash);
	}
	const present = filesUnder(dir).filter((path) => path !== 'SHA256SUMS');
	for (const path of present) {
		const hash = expected.get(path);
		if (!hash) found.push(`added: ${path}`);
		else if (sha256(join(dir, path)) !== hash) found.push(`changed: ${path}`);
	}
	for (const path of expected.keys()) if (!present.includes(path)) found.push(`removed: ${path}`);
	return found;
}
