import { Action } from '../components/Action.tsx';
import { Terminal } from '../components/Terminal.tsx';
import { ToolCard } from '../components/ToolCard.tsx';
import example from '../data/yidam-example.json' with { type: 'json' };
import { yidam } from '../lib/pages.ts';
import { href, organization } from '../lib/site.ts';
import { tools } from '../lib/tools.ts';

export function Home() {
	return (
		<div className="split">
			<div>
				<h1>Tools for people and agents who work together</h1>
				<p className="lead">
					RigpAI (say “rig-pie”) makes open-source tools for work that people and AI agents share. The work stays in
					plain files and in Git, so a person can read what an agent changed, check it, and undo it.
				</p>
				<p className="actions">
					<Action href={href(yidam.path)}>Try yidam</Action>
					<a href={organization}>See everything on GitHub</a>
				</p>
				<h2>Who it is for</h2>
				<p>
					Developers who already work with a coding agent, and want what the agent writes down to be as easy to review
					as code.
				</p>
			</div>
			<section className="cards" aria-labelledby="tools">
				<h2 id="tools" className="quiet">
					Tools
				</h2>
				{tools.map((tool) => (
					<ToolCard key={tool.id} tool={tool}>
						{tool.id === 'yidam' && (
							<>
								<p>After someone renames one file by hand, its check names the three links that broke:</p>
								<Terminal
									label="What yidam graph-check prints"
									lines={[`$ ${example.break.commands.at(-1)}`, ...example.break.output]}
								/>
							</>
						)}
					</ToolCard>
				))}
			</section>
		</div>
	);
}
