<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let show = false;
	export let edit = false;
	export let folderId: string | null = null;
	export let parentId: string | null = null;
	export let onSubmit: (data: any) => void | Promise<void> = () => {};

	let name = '';
	let data: any = {};
</script>

<Modal bind:show size="sm">
	<form
		class="p-5 dark:text-gray-100"
		on:submit|preventDefault={async () => {
			await onSubmit({ name, data, meta: {}, parent_id: parentId, id: folderId });
			show = false;
		}}
	>
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{edit ? $i18n.t('Edit Folder') : $i18n.t('New Folder')}</div>
			<button type="button" on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		<input
			type="text"
			bind:value={name}
			required
			placeholder={$i18n.t('Folder Name')}
			class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none mb-4"
		/>
		<div class="flex justify-end gap-2">
			<button type="button" class="px-3 py-1.5 text-sm rounded-lg" on:click={() => (show = false)}>
				{$i18n.t('Cancel')}
			</button>
			<button type="submit" class="px-4 py-1.5 text-sm rounded-full bg-black text-white dark:bg-white dark:text-black">
				{$i18n.t('Save')}
			</button>
		</div>
	</form>
</Modal>
