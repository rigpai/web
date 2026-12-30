import { expect, test } from 'vitest';
import { externalLinks } from '../../scripts/external-links.ts';

test('the weekly check finds links to other sites, and leaves out this site and anchors', () => {
	const html = `<link rel="canonical" href="https://rigp.ai/about/"><a href="/yidam/">yidam</a>
		<a href="https://github.com/rigpai">GitHub</a> <a class="x" href="https://example.com/docs/#part">Docs</a>
		<a href="https://rigp.ai">Home</a>`;
	expect(externalLinks(html, 'https://rigp.ai')).toEqual(['https://github.com/rigpai', 'https://example.com/docs/']);
});
