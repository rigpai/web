// Where the site lives. `site.json` holds the settings, and the build sets the path it is served under.
import settings from '../../site.json' with { type: 'json' };

export const { name, address, launched, organization, repository } = settings;

/** A path on this site. It starts with a slash, and a page's path also ends with one. */
export type Path = `/${string}`;

/**
 * The address to write in a link to a page or a file of this site. It includes the path the site is served under,
 * which is `/` at rigp.ai and `/web/` at the test address.
 */
export function href(path: Path): string {
	return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}

/**
 * The address of a built file, such as a picture, on the main domain. Another site fetches the picture of a shared
 * link from there, so it cannot be a path.
 */
export function absolute(file: string): string {
	const base = import.meta.env.BASE_URL;
	if (!file.startsWith(base)) throw new Error(`${file} is not a file of this site`);
	return `${address}/${file.slice(base.length)}`;
}

/** The one address a page is known by, always on the main domain. */
export function canonical(path: Path): string {
	return address + path;
}
