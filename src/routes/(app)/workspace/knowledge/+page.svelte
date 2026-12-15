<script lang="ts">
	import { onMount } from 'svelte';
	import { getKnowledgeBases, createNewKnowledge } from '$lib/apis/knowledge';
	let items: any[] = [];
	let name = '';
	let description = '';
	const load = async () => {
		items = (await getKnowledgeBases(localStorage.token).catch(() => [])) || [];
	};
	onMount(load);
</script>

<div class="max-w-3xl mx-auto space-y-4">
	<h1 class="text-lg font-semibold">Knowledge Bases</h1>
	<form
		class="flex gap-2"
		on:submit|preventDefault={async () => {
			if (!name) return;
			await createNewKnowledge(localStorage.token || '', name, description, []);
			name = '';
			description = '';
			await load();
		}}
	>
		<input bind:value={name} placeholder="Name" class="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none" />
		<input bind:value={description} placeholder="Description" class="flex-1 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none" />
		<button type="submit" class="px-4 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm">Create</button>
	</form>
	<div class="space-y-2">
		{#each items as kb}
			<div class="p-3 rounded-xl border border-gray-100 dark:border-gray-850">
				<div class="font-medium text-sm">{kb.name}</div>
				<div class="text-xs text-gray-500">{kb.description || ''}</div>
			</div>
		{/each}
	</div>
</div>
