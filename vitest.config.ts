import { defineConfig } from 'vitest/config';

// `npm test` runs test/unit, and `npm run test:site` runs test/site, which opens both builds in a browser.
export default defineConfig({
	test: { include: ['test/**/*.test.ts'], testTimeout: 60_000, hookTimeout: 60_000 },
});
