import { repository } from '../lib/site.ts';

export function Privacy() {
	return (
		<article className="prose">
			<h1>Privacy</h1>

			<h2>What this site collects</h2>
			<p>
				Nothing. It sets no cookies, runs no analytics and no JavaScript, has no forms, and loads nothing from any other
				site. Its fonts, images and styles all come from this site.
			</p>

			<h2>What its host collects</h2>
			<p>
				The site is served by GitHub Pages. GitHub logs the IP address of every visitor and stores it for security
				purposes, whether or not the visitor is signed in to GitHub. RigpAI has no access to those logs.{' '}
				<a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">
					GitHub’s documentation
				</a>{' '}
				and its{' '}
				<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
					privacy statement
				</a>{' '}
				say more.
			</p>

			<h2>Links to other sites</h2>
			<p>Links to GitHub and to yidam’s documentation leave this site. Those sites have their own practices.</p>

			<h2>Changes</h2>
			<p>
				This page changes when the answer does. Its history is public, in <a href={repository}>the site’s repository</a>
				.
			</p>
		</article>
	);
}
