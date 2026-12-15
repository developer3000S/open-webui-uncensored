<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { getChatByShareId } from '$lib/apis/chats';

	let chat: any = null;
	let loading = true;

	onMount(async () => {
		try {
			chat = await getChatByShareId(localStorage.token || '', page.params.id);
		} catch {
			chat = null;
		} finally {
			loading = false;
		}
	});
</script>

<div class="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6 max-w-3xl mx-auto">
	{#if loading}
		<div class="text-center py-12 text-sm text-gray-500">Loading shared chat...</div>
	{:else if !chat}
		<div class="text-center py-12 text-sm text-gray-500">Shared chat not found.</div>
	{:else}
		<h1 class="text-2xl font-semibold mb-6">{chat.title || 'Shared Chat'}</h1>
		<div class="space-y-4">
			{#each Object.values(chat.chat?.history?.messages || {}) as any[] as msg}
				<div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-850">
					<div class="text-xs font-medium uppercase text-gray-500 mb-1">{msg.role}</div>
					<div class="text-sm whitespace-pre-wrap">{msg.content}</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
