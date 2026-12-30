import { Action } from '../components/Action.tsx';
import { Terminal } from '../components/Terminal.tsx';
import example from '../data/yidam-example.json' with { type: 'json' };
import { tool } from '../lib/tools.ts';

export function Yidam() {
	const { links } = tool('yidam');
	return (
		<article className="prose">
			<p className="eyebrow">yidam, a RigpAI tool</p>
			<h1>yidam</h1>
			<p className="lead">
				yidam is a command-line tool that keeps a knowledge graph in a Git repository. A knowledge graph here is a
				folder of short files, one for each thing you know about, with named links between them.
			</p>
			<p>
				The word “yidam” is borrowed from Tibetan Buddhist practice, where it means a form that a person chooses and
				commits to.
			</p>

			<h2>The problem</h2>
			<p>
				Notes that people and agents write together go wrong quietly. Someone renames a file, and the links to it break.
				A claim loses its source. Nobody notices until somebody relies on it.
			</p>

			<h2>What yidam does</h2>
			<ul>
				<li>Keeps every note as a file in Git, so each change has an author and a history.</li>
				<li>Checks the whole graph. A broken link is an error.</li>
				<li>Lets you mark each claim as verified, inferred or open, and point it at its source.</li>
				<li>Lets an agent propose a change on a branch. A person reviews it and merges it.</li>
			</ul>

			<h2>A short example</h2>
			<p>
				yidam comes with a small sample graph about river flow below dams. Rename one of its files the ordinary way, and
				the check finds the three links that broke:
			</p>
			<Terminal label="Commands that break three links" lines={example.break.commands} />
			<Terminal label="What the check prints" lines={example.break.output} />
			<p>Put the file back, and let yidam do the rename. It moves the file and rewrites the links together:</p>
			<Terminal label="Commands that rename the file" lines={example.repair.commands} />
			<Terminal label="What the check prints now" lines={example.repair.output} />

			<h2>Start</h2>
			{links.quickstart && (
				<p className="actions">
					<Action href={links.quickstart}>Follow the quickstart</Action>
					<span>It installs yidam and walks through this example.</span>
				</p>
			)}
			<p className="links">
				{links.documentation && <a href={links.documentation}>Documentation</a>}
				<a href={links.source}>Source on GitHub</a>
			</p>
		</article>
	);
}
