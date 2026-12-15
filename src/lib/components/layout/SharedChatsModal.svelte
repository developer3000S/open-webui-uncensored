<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';
	import { getSharedChatList } from '$lib/apis/chats';

	const i18n = getContext<Writable<i18nType>>('i18n');
	export let show = false;

	let chats: any[] = [];
	$: if (show) {
		getSharedChatList(localStorage.token)
			.then((res) => (chats = res || []))
			.catch(() => (chats = []));
	}
</script>

<Modal bind:show size="md">
	<div class="p-5 dark:text-gray-100">
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{$i18n.t('Shared Links')}</div>
			<button on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		{#if chats.length === 0}
			<div class="py-6 text-center text-sm text-gray-500">{$i18n.t('No shared chats')}</div>
		{:else}
			<div class="space-y-2 max-h-80 overflow-y-auto">
				{#each chats as chat (chat.id)}
					<div class="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-850">
						<a href="/s/{chat.share_id || chat.id}" class="text-sm truncate hover:underline" on:click={() => (show = false)}>
							{chat.title || 'Shared Chat'}
						</a>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</Modal>
