import { appendFileSync, cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeEach, expect, test } from 'vitest';
import { differences } from '../../scripts/bundle.ts';
import lock from '../../vendor/rigpai.lock.json' with { type: 'json' };

const vendor = fileURLToPath(new URL('../../vendor/rigpai', import.meta.url));

test('the committed design system is the release, unchanged', () => {
	expect(differences(vendor, lock.sumsSha256)).toEqual([]);
});

// The same check on a copy that was edited by hand, to prove that it can fail.
const scratch = mkdtempSync(join(tmpdir(), 'bundle-'));
const copy = join(scratch, 'rigpai');
beforeEach(() => {
	rmSync(copy, { recursive: true, force: true });
	cpSync(vendor, copy, { recursive: true });
});
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

test('an edited file is noticed', () => {
	appendFileSync(join(copy, 'design/tokens/colors.css'), '\n:root { --brand-600: hotpink; }\n');
	expect(differences(copy, lock.sumsSha256)).toEqual(['changed: design/tokens/colors.css']);
});

test('an added file is noticed', () => {
	writeFileSync(join(copy, 'design/extra.css'), '');
	expect(differences(copy, lock.sumsSha256)).toEqual(['added: design/extra.css']);
});

test('a removed file is noticed', () => {
	rmSync(join(copy, 'design/assets/logo.svg'));
	expect(differences(copy, lock.sumsSha256)).toEqual(['removed: design/assets/logo.svg']);
});

test('an edited list of checksums is noticed', () => {
	appendFileSync(join(copy, 'SHA256SUMS'), `${'0'.repeat(64)}  design/extra.css\n`);
	writeFileSync(join(copy, 'design/extra.css'), '');
	expect(differences(copy, lock.sumsSha256)).toContain('SHA256SUMS is not the list that the release published');
});
