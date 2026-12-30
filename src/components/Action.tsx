import type { ReactNode } from 'react';

/**
 * The main action on a page, as a link. The design system's `Button` can be a link too, but its hover colours need
 * JavaScript, and this site ships none, so this is a link styled with the same roles. README.md lists it as a gap.
 */
export function Action({ href, children }: { href: string; children: ReactNode }) {
	return (
		<a className="action" href={href}>
			{children}
		</a>
	);
}
