// Serves a built site the way GitHub Pages does, under the path it was built for.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { type Server, createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize } from 'node:path';

const types: Record<string, string> = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.woff2': 'font/woff2',
	'.txt': 'text/plain; charset=utf-8',
	'.xml': 'application/xml; charset=utf-8',
};

export interface Served {
	/** Such as `http://127.0.0.1:4321`, with no path. */
	origin: string;
	close: () => Promise<void>;
}

export async function serve(dir: string, base: string): Promise<Served> {
	const missing = readFileSync(join(dir, '404.html'));
	const server: Server = createServer((request, response) => {
		const { pathname } = new URL(request.url ?? '/', 'http://localhost');
		const send = (status: number, body: Buffer | string, type: string) =>
			response.writeHead(status, { 'Content-Type': type }).end(body);
		// Another path on the same host belongs to another site.
		if (!pathname.startsWith(base)) return send(404, 'Not this site', 'text/plain');

		const inside = normalize(decodeURIComponent(pathname.slice(base.length)));
		if (inside.startsWith('..')) return send(404, missing, types['.html'] as string);
		const path = join(dir, inside);
		const isFolder = existsSync(path) && statSync(path).isDirectory();
		// A folder without its final slash is redirected to the address with one.
		if (isFolder && !pathname.endsWith('/')) return response.writeHead(301, { Location: `${pathname}/` }).end();
		const file = isFolder ? join(path, 'index.html') : path;
		if (!existsSync(file) || statSync(file).isDirectory()) return send(404, missing, types['.html'] as string);
		send(200, readFileSync(file), types[extname(file)] ?? 'application/octet-stream');
	});
	await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
	const { port } = server.address() as AddressInfo;
	return {
		origin: `http://127.0.0.1:${port}`,
		close: () => new Promise((resolve) => server.close(() => resolve())),
	};
}
