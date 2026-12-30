// The tools, read from the one file that lists them: `src/data/tools.json`.
import list from '../data/tools.json' with { type: 'json' };
import type { Path } from './site.ts';

export interface Tool {
	/** Lower case, never shown, and never changed once a page uses it. */
	id: string;
	name: string;
	/** A word or two on whether it can be used today, such as "Available", "Live" or "Not live yet". */
	status: string;
	/** What it is, for someone who has never heard of it. */
	description: string;
	/** Its page on this site, if it has one. */
	page?: Path;
	links: {
		source: string;
		/** The tool itself, if it is a site. The link shows the address's host. */
		site?: string;
		quickstart?: string;
		documentation?: string;
	};
}

export const tools = list as Tool[];

/** The tool with this id. A page that names a tool which is gone fails the build here. */
export function tool(id: string): Tool {
	const found = tools.find((entry) => entry.id === id);
	if (!found) throw new Error(`src/data/tools.json has no tool with the id "${id}".`);
	return found;
}
