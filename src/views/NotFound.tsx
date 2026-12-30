import { Action } from '../components/Action.tsx';
import { href } from '../lib/site.ts';

export function NotFound() {
	return (
		<article className="prose">
			<h1>This page does not exist</h1>
			<p className="lead">The address may be mistyped, or the page may have moved.</p>
			<p className="actions">
				<Action href={href('/')}>Go to the home page</Action>
				<a href={href('/#tools')}>See the tools</a>
			</p>
		</article>
	);
}
