<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let show = false;
	export let title = '';
	export let emptyPlaceholder = '';
	export let query = '';
	export let orderBy = 'updated_at';
	export let direction = 'desc';
	export let chatList: any[] | null = null;
	export let allChatsLoaded = false;
	export let chatListLoading = false;
	export let onUpdate: () => void | Promise<void> = () => {};
	export let loadHandler: () => void | Promise<void> = () => {};
	export let unarchiveHandler: any = null;
	export let shareUrl = false;
</script>

<Modal bind:show size="md">
	<div class="p-5 dark:text-gray-100">
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{title || $i18n.t('Chats')}</div>
			<button on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		<input
			type="text"
			bind:value={query}
			placeholder={$i18n.t('Search...')}
			class="w-full px-3 py-1.5 mb-3 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none"
		/>
		{#if chatListLoading}
			<div class="py-6 text-center text-sm text-gray-500">{$i18n.t('Loading...')}</div>
		{:else if !chatList || chatList.length === 0}
			<div class="py-6 text-center text-sm text-gray-500">{emptyPlaceholder || $i18n.t('No chats found')}</div>
		{:else}
			<div class="space-y-1.5 max-h-80 overflow-y-auto">
				{#each chatList as chat (chat.id)}
					<div class="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850">
						<a href="/c/{chat.id}" class="text-sm truncate flex-1" on:click={() => (show = false)}>
							{chat.title || 'Untitled'}
						</a>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</Modal>
