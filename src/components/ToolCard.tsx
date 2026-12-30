import type { ReactNode } from 'react';
import { Badge, Card } from '../../vendor/rigpai/design/index.js';
import { href } from '../lib/site.ts';
import type { Tool } from '../lib/tools.ts';

/** One tool on the home page. Everything it says comes from `src/data/tools.json`. */
export function ToolCard({ tool, children }: { tool: Tool; children?: ReactNode }) {
	return (
		<Card as="article" padding="lg">
			<h3>
				{tool.name} <Badge>{tool.status}</Badge>
			</h3>
			<p>{tool.description}</p>
			{children}
			<p className="links">
				{tool.page && <a href={href(tool.page)}>About {tool.name}</a>}
				{tool.links.site && <a href={tool.links.site}>{new URL(tool.links.site).host}</a>}
				{tool.links.quickstart && (
					<a href={tool.links.quickstart} aria-label={`Quickstart for ${tool.name}`}>
						Quickstart
					</a>
				)}
				<a href={tool.links.source} aria-label={`Source of ${tool.name}`}>
					Source
				</a>
			</p>
		</Card>
	);
}
