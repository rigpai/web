import type { ReactNode } from 'react';
import { Button } from '../../vendor/rigpai/design/index.js';

/** Keep the page action large enough to tap and let long labels wrap. */
export function Action({ href, children }: { href: string; children: ReactNode }) {
	return (
		<Button
			href={href}
			size="lg"
			style={{ minHeight: 44, padding: '0 var(--space-6)', fontSize: 'inherit', whiteSpace: 'normal' }}
		>
			{children}
		</Button>
	);
}
