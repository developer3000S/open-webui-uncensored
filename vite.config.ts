import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter(),
			alias: {
				$lib: 'src/lib'
			},
			onwarn: (warning, handler) => {
				const { code } = warning;
				if (code === 'css-unused-selector' || code === 'a11y_consider_explicit_label') return;
				handler(warning);
			}
		})
	],
	define: {
		APP_VERSION: JSON.stringify(process.env.npm_package_version || '0.13.0'),
		APP_BUILD_HASH: JSON.stringify(process.env.APP_BUILD_HASH || 'dev-build')
	},
	server: {
		host: '0.0.0.0',
		port: 3000,
		allowedHosts: true
	},
	preview: {
		host: '0.0.0.0',
		port: 3000
	},
	build: {
		sourcemap: false
	},
	worker: {
		format: 'es'
	}
});
