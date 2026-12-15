<script lang="ts">
	import { onMount } from 'svelte';
	import { getNotes, createNewNote } from '$lib/apis/notes';

	let notes: any[] = [];
	let title = '';
	let content = '';

	const load = async () => {
		const res = await getNotes(localStorage.token || '', true).catch(() => []);
		notes = Array.isArray(res) ? res : [];
	};
	onMount(load);
</script>

<div class="max-w-4xl mx-auto w-full p-6 space-y-4 overflow-y-auto">
	<h1 class="text-xl font-semibold">Notes</h1>
	<form
		class="space-y-2 p-4 rounded-xl bg-gray-50 dark:bg-gray-850"
		on:submit|preventDefault={async () => {
			if (!title) return;
			await createNewNote(localStorage.token || '', { title, data: { content: { md: content } } });
			title = '';
			content = '';
			await load();
		}}
	>
		<input bind:value={title} placeholder="Note title..." class="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-900 text-sm outline-none" />
		<textarea bind:value={content} rows="4" placeholder="Write a note..." class="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-900 text-sm outline-none"></textarea>
		<button type="submit" class="px-4 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm">Save Note</button>
	</form>
	<div class="grid gap-3 md:grid-cols-2">
		{#each notes as n}
			<div class="p-4 rounded-xl border border-gray-100 dark:border-gray-850">
				<div class="font-medium text-sm">{n.title}</div>
				<div class="text-xs text-gray-500 mt-1 whitespace-pre-wrap">{n.data?.content?.md || ''}</div>
			</div>
		{/each}
	</div>
</div>
