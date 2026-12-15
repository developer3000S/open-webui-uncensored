<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';
	import { getFiles, deleteFileById } from '$lib/apis/files';

	const i18n = getContext<Writable<i18nType>>('i18n');
	export let show = false;

	let files: any[] = [];
	const load = () => {
		getFiles(localStorage.token)
			.then((res) => (files = res || []))
			.catch(() => (files = []));
	};
	$: if (show) load();
</script>

<Modal bind:show size="md">
	<div class="p-5 dark:text-gray-100">
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{$i18n.t('Files')}</div>
			<button on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		{#if files.length === 0}
			<div class="py-6 text-center text-sm text-gray-500">{$i18n.t('No files uploaded')}</div>
		{:else}
			<div class="space-y-2 max-h-80 overflow-y-auto">
				{#each files as f (f.id)}
					<div class="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm">
						<span class="truncate">{f.filename || f.meta?.name || f.id}</span>
						<button
							class="text-xs text-red-500 ml-2"
							on:click={async () => {
								await deleteFileById(localStorage.token, f.id);
								load();
							}}
						>
							{$i18n.t('Delete')}
						</button>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</Modal>
