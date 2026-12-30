// The design system's components are React. They are rendered here, while the site is built, into plain HTML, so no
// page needs React or any other JavaScript in the browser.
import { createElement, type FunctionComponent } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

export function render<Props extends object>(view: FunctionComponent<Props>, props: Props): string {
	return renderToStaticMarkup(createElement(view, props));
}
