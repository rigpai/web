import logo from '../../vendor/rigpai/design/assets/logo.svg?url';
import logoDark from '../../vendor/rigpai/design/assets/logo-dark.svg?url';
import { about } from '../lib/pages.ts';
import { href, organization, type Path } from '../lib/site.ts';
import { tools } from '../lib/tools.ts';

/** The logo and the main links. `current` is the path of the page being shown. */
export function Header({ current }: { current?: Path }) {
	const links = [
		...tools.flatMap((tool) => (tool.page ? [{ label: tool.name, path: tool.page }] : [])),
		{ label: 'About', path: about.path },
	];
	return (
		<header className="top">
			<a className="skip" href="#content">
				Skip to the content
			</a>
			<a className="logo" href={href('/')}>
				<picture>
					<source srcSet={logoDark} media="(prefers-color-scheme: dark)" />
					<img src={logo} alt="RigpAI, home" width="109" height="28" />
				</picture>
			</a>
			<nav aria-label="Main">
				{links.map(({ label, path }) => (
					<a key={path} href={href(path)} aria-current={path === current ? 'page' : undefined}>
						{label}
					</a>
				))}
				<a href={organization}>GitHub</a>
			</nav>
		</header>
	);
}
