<script lang="ts">
	import '../tailwind.css';
	import '../app.css';
	import { Toaster } from 'svelte-sonner';
	import { onMount, setContext } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import i18nStore from '$lib/i18n';
	import {
		config,
		user,
		theme,
		socket,
		mobile,
		WEBUI_NAME,
		settings
	} from '$lib/stores';
	import { getBackendConfig } from '$lib/apis';
	import { getSessionUser } from '$lib/apis/auths';
	import { setTextScale } from '$lib/utils/text-scale';
	import { applyAccentTheme, getStoredAccentTheme } from '$lib/themes';

	setContext('i18n', i18nStore);

	let loaded = false;

	function createSocketShim() {
		const id = `sess-${Math.random().toString(36).slice(2, 10)}`;
		const listeners = new Map<string, Set<Function>>();
		let es: EventSource | null = null;

		if (typeof EventSource !== 'undefined') {
			es = new EventSource(`/api/v1/events/stream?session_id=${encodeURIComponent(id)}`);
			es.addEventListener('events', (e: MessageEvent) => {
				try {
					const payload = JSON.parse(e.data);
					listeners.get('events')?.forEach((fn) => fn(payload));
				} catch {
					// ignore
				}
			});
			es.addEventListener('connected', () => {
				listeners.get('connect')?.forEach((fn) => fn());
			});
		}

		return {
			id,
			on(event: string, fn: Function) {
				if (!listeners.has(event)) listeners.set(event, new Set());
				listeners.get(event)!.add(fn);
			},
			off(event: string, fn?: Function) {
				if (!fn) listeners.delete(event);
				else listeners.get(event)?.delete(fn);
			},
			emit(_event: string, _data?: any) {
				// handled via HTTP endpoints
			},
			disconnect() {
				es?.close();
			}
		};
	}

	onMount(async () => {
		const splash = document.getElementById('splash-screen');
		if (splash) splash.remove();

		if (typeof window !== 'undefined') {
			theme.set(localStorage.getItem('theme') || 'system');
			applyAccentTheme(getStoredAccentTheme());
			mobile.set(window.innerWidth < 768);
			const onResize = () => mobile.set(window.innerWidth < 768);
			window.addEventListener('resize', onResize);
		}

		try {
			const backendConfig = await getBackendConfig();
			if (backendConfig) {
				config.set(backendConfig);
				WEBUI_NAME.set(backendConfig.name || 'Open WebUI');
			}
		} catch (e) {
			console.error(e);
		}

		if (!localStorage.token) {
			localStorage.token = 'local-admin-token';
		}

		try {
			const sessionUser = await getSessionUser(localStorage.token);
			if (sessionUser) {
				user.set(sessionUser);
				if (sessionUser.settings?.ui) {
					settings.set(sessionUser.settings.ui);
					if (sessionUser.settings.ui.textScale) {
						setTextScale(sessionUser.settings.ui.textScale);
					}
				}
			} else if (page.url.pathname !== '/auth') {
				await goto('/auth');
			}
		} catch {
			if (page.url.pathname !== '/auth') {
				await goto('/auth');
			}
		}

		socket.set(createSocketShim());
		loaded = true;
	});
</script>

<svelte:head>
	<title>{$WEBUI_NAME}</title>
</svelte:head>

<Toaster richColors position="top-right" />

{#if loaded}
	<slot />
{/if}
