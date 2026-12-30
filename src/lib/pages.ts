// Every page with an address of its own. The sitemap, `llms.txt` and each page's head are made from this list.
import type { Path } from './site.ts';

export interface Page {
	path: Path;
	/** The browser tab, search results and social cards show it. */
	title: string;
	/** One or two sentences, for search results and social cards. */
	description: string;
}

export const home: Page = {
	path: '/',
	title: 'RigpAI: tools for people and agents who work together',
	description:
		'RigpAI makes open-source tools for work that people and AI agents share. Its first tool, yidam, keeps a knowledge graph in Git.',
};

export const yidam: Page = {
	path: '/yidam/',
	title: 'yidam: a knowledge graph in Git, for people and agents · RigpAI',
	description:
		'yidam keeps linked notes in a Git repository and checks every change, so people and AI agents can write them together.',
};

export const about: Page = {
	path: '/about/',
	title: 'About · RigpAI',
	description: 'Who is behind RigpAI, how its tools are made, and how to get in touch through GitHub.',
};

export const privacy: Page = {
	path: '/privacy/',
	title: 'Privacy · RigpAI',
	description: 'This site collects nothing about you. Its host, GitHub Pages, logs IP addresses.',
};

/** In the order of the sitemap. To add a page, add it here and add its file in `src/pages/`. */
export const pages: Page[] = [home, yidam, about, privacy];

/** Served for every address that has no page, so it has no address of its own. */
export const notFound = {
	title: 'Page not found · RigpAI',
	description: 'This address has no page.',
};
