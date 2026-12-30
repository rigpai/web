/** Commands to type, or what a command printed. It can be scrolled sideways with the keyboard. */
export function Terminal({ label, lines }: { label: string; lines: string[] }) {
	return (
		// A keyboard has to reach a block that scrolls sideways.
		// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
		<pre tabIndex={0} aria-label={label}>
			<code>{lines.join('\n')}</code>
		</pre>
	);
}
