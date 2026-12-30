import { about, privacy } from '../lib/pages.ts';
import { href, organization } from '../lib/site.ts';

export function Footer() {
	return (
		<footer>
			<nav aria-label="Footer">
				<a href={href(about.path)}>About</a>
				<a href={href(privacy.path)}>Privacy</a>
				<a href={organization}>GitHub</a>
			</nav>
			<p>Text under CC BY 4.0, code under MIT. This site sets no cookies and counts no visits.</p>
		</footer>
	);
}
