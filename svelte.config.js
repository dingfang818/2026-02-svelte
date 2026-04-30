import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		paths: {
			base: process.argv.includes('dev') ? '' : '/2026-02-svelte'
		},
		prerender: {
			// 忽略 HTTP 错误以及丢失的锚点 ID 错误
			handleHttpError: 'ignore',
			handleMissingId: 'ignore'
		}
	}
};

export default config;