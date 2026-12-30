// Runs the example on the yidam page with the real yidam, pinned in mise.toml. The page shows what this test saw.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, expect, test } from 'vitest';
import example from '../../src/data/yidam-example.json' with { type: 'json' };

const dir = mkdtempSync(join(tmpdir(), 'yidam-example-'));
afterAll(() => rmSync(dir, { recursive: true, force: true }));

// The example makes a commit, so Git needs a name. Nothing is read from the computer's own Git settings.
const env = {
	PATH: process.env.PATH ?? '',
	HOME: dir,
	GIT_CONFIG_GLOBAL: '/dev/null',
	GIT_CONFIG_SYSTEM: '/dev/null',
	GIT_AUTHOR_NAME: 'Example',
	GIT_AUTHOR_EMAIL: 'example@example.invalid',
	GIT_COMMITTER_NAME: 'Example',
	GIT_COMMITTER_EMAIL: 'example@example.invalid',
};

/** Runs the commands in one shell, in `cwd`, and returns what the last one printed and its exit code. */
function run(commands: string[], cwd: string) {
	const quiet = commands.slice(0, -1).map((command) => `{ ${command}; } >/dev/null 2>&1 || exit 97`);
	const script = [...quiet, `${commands.at(-1)} 2>&1`].join('\n');
	const result = spawnSync('sh', ['-c', script], { cwd, env, encoding: 'utf8' });
	return { output: result.stdout.trimEnd().split('\n'), exit: result.status };
}

test('yidam is installed, at the version in mise.toml', () => {
	// Run the tests with `mise run check`, which puts the pinned yidam on the path.
	expect(execFileSync('yidam', ['--version'], { env, encoding: 'utf8' })).toMatch(/^yidam \d+\.\d+\.\d+/);
});

test('renaming a file by hand breaks three links, as the page says', () => {
	expect(run(example.break.commands, dir)).toEqual({ output: example.break.output, exit: example.break.exit });
});

test('`yidam rename` repairs them, as the page says', () => {
	const inside = join(dir, 'streamflow');
	expect(run(example.repair.commands, inside)).toEqual({ output: example.repair.output, exit: example.repair.exit });
});
