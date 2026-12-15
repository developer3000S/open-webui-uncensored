<script lang="ts">
	export let builtinTools: Record<string, boolean> = {};
	const tools = [
		{ id: 'time', label: 'Current Time' },
		{ id: 'web_search', label: 'Web Search' },
		{ id: 'memory', label: 'Memory' },
		{ id: 'chats', label: 'Chats' },
		{ id: 'notes', label: 'Notes' },
		{ id: 'knowledge', label: 'Knowledge' }
	];
</script>

<div class="flex flex-wrap gap-2">
	{#each tools as t}
		<label class="flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg bg-gray-50 dark:bg-gray-850 cursor-pointer">
			<input type="checkbox" bind:checked={builtinTools[t.id]} />
			<span>{t.label}</span>
		</label>
	{/each}
</div>
