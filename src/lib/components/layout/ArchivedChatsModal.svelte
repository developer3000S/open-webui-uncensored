<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';
	import { getArchivedChatList, archiveChatById, deleteChatById } from '$lib/apis/chats';
	import { toast } from 'svelte-sonner';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let show = false;
	export let onUpdate: () => void | Promise<void> = () => {};
	export let onDelete: (id: string) => void | Promise<void> = () => {};

	let chats: any[] = [];
	let loading = false;

	const load = async () => {
		loading = true;
		try {
			chats = (await getArchivedChatList(localStorage.token)) || [];
		} catch {
			chats = [];
		} finally {
			loading = false;
		}
	};

	$: if (show) {
		load();
	}
</script>

<Modal bind:show size="md">
	<div class="p-5 dark:text-gray-100">
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{$i18n.t('Archived Chats')}</div>
			<button on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		{#if loading}
			<div class="py-6 text-center text-sm text-gray-500">{$i18n.t('Loading...')}</div>
		{:else if chats.length === 0}
			<div class="py-6 text-center text-sm text-gray-500">{$i18n.t('No archived chats')}</div>
		{:else}
			<div class="space-y-2 max-h-80 overflow-y-auto">
				{#each chats as chat (chat.id)}
					<div class="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-850">
						<a href="/c/{chat.id}" class="text-sm truncate flex-1 hover:underline" on:click={() => (show = false)}>
							{chat.title || 'Untitled'}
						</a>
						<div class="flex gap-2 ml-2">
							<button
								class="text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-800"
								on:click={async () => {
									await archiveChatById(localStorage.token, chat.id);
									toast.success($i18n.t('Chat unarchived'));
									await load();
									await onUpdate();
								}}
							>
								{$i18n.t('Unarchive')}
							</button>
							<button
								class="text-xs px-2 py-1 rounded text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
								on:click={async () => {
									await deleteChatById(localStorage.token, chat.id);
									await onDelete(chat.id);
									await load();
								}}
							>
								{$i18n.t('Delete')}
							</button>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</Modal>
