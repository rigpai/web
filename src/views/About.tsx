import { href, repository } from '../lib/site.ts';
import { tool } from '../lib/tools.ts';

export function About() {
	const yidam = tool('yidam');
	return (
		<article className="prose">
			<h1>About</h1>
			<p className="lead">RigpAI makes tools for people and agents who work together. Say “rig-pie”.</p>

			<h2>Who is behind it</h2>
			<p>
				RigpAI is the work of one person, Cory Parent, who is <a href="https://github.com/goedelsoup">goedelsoup</a> on
				GitHub. The tools and this site are written by a person working with AI agents, in public repositories on
				GitHub.
			</p>

			<h2>Get in touch</h2>
			<p>Everything goes through GitHub.</p>
			<ul>
				<li>
					About {yidam.name}: <a href={`${yidam.links.source}/issues`}>open an issue in its repository</a>.
				</li>
				<li>
					About this site, or anything else: <a href={`${repository}/issues`}>open an issue in rigpai/web</a>.
				</li>
			</ul>
			<p>
				There is no email address. The <code>rigp.ai</code> domain sends and receives no mail.
			</p>

			<h2>Licenses</h2>
			<p>
				The text of this site is under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Its code is
				under the <a href={`${repository}/blob/main/LICENSE`}>MIT License</a>. Each tool has its own license.
			</p>
			<p>
				The fonts are <a href={href('/licenses/source-serif-4.txt')}>Source Serif 4</a>,{' '}
				<a href={href('/licenses/atkinson-hyperlegible-next.txt')}>Atkinson Hyperlegible Next</a> and{' '}
				<a href={href('/licenses/ibm-plex-mono.txt')}>IBM Plex Mono</a>, each under the SIL Open Font License.
			</p>
		</article>
	);
}
