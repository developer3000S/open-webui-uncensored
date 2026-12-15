<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';

	const i18n = getContext<Writable<i18nType>>('i18n');
	export let show = false;
	export let manifest: Record<string, any> = {};
</script>

<Modal bind:show size="sm">
	<div class="p-5 dark:text-gray-100">
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{$i18n.t('Manifest')}</div>
			<button type="button" on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		<pre class="text-xs p-3 rounded-lg bg-gray-50 dark:bg-gray-850 overflow-x-auto max-h-80">{JSON.stringify(manifest, null, 2)}</pre>
	</div>
</Modal>
