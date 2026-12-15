<script lang="ts">
	import { onMount } from 'svelte';
	import { getPrompts, createNewPrompt } from '$lib/apis/prompts';
	let items: any[] = [];
	let command = '';
	let title = '';
	let content = '';
	const load = async () => {
		items = (await getPrompts(localStorage.token).catch(() => [])) || [];
	};
	onMount(load);
</script>

<div class="max-w-3xl mx-auto space-y-4">
	<h1 class="text-lg font-semibold">Prompts</h1>
	<form
		class="space-y-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-850"
		on:submit|preventDefault={async () => {
			if (!command || !title) return;
			await createNewPrompt(localStorage.token || '', { command, name: title, content });
			command = ''; title = ''; content = '';
			await load();
		}}
	>
		<div class="flex gap-2">
			<input bind:value={command} placeholder="/command" class="px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 text-sm outline-none" />
			<input bind:value={title} placeholder="Title" class="flex-1 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 text-sm outline-none" />
		</div>
		<textarea bind:value={content} rows="2" placeholder="Prompt template..." class="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 text-sm outline-none"></textarea>
		<button type="submit" class="px-4 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm">Save Prompt</button>
	</form>
	<div class="space-y-2">
		{#each items as p}
			<div class="p-3 rounded-xl border border-gray-100 dark:border-gray-850">
				<div class="font-medium text-sm">{p.name || p.title} <span class="text-xs text-gray-500">/{p.command}</span></div>
				<div class="text-xs text-gray-500 mt-1">{p.content}</div>
			</div>
		{/each}
	</div>
</div>
