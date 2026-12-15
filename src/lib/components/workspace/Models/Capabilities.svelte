<script lang="ts">
	export let capabilities: Record<string, boolean> = {};
	const keys = [
		{ id: 'vision', label: 'Vision' },
		{ id: 'file_upload', label: 'File Upload' },
		{ id: 'web_search', label: 'Web Search' },
		{ id: 'image_generation', label: 'Image Generation' },
		{ id: 'code_interpreter', label: 'Code Interpreter' },
		{ id: 'citations', label: 'Citations' },
		{ id: 'status_updates', label: 'Status Updates' },
		{ id: 'builtin_tools', label: 'Builtin Tools' }
	];
</script>

<div class="flex flex-wrap gap-2">
	{#each keys as k}
		<label class="flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg bg-gray-50 dark:bg-gray-850 cursor-pointer">
			<input type="checkbox" bind:checked={capabilities[k.id]} />
			<span>{k.label}</span>
		</label>
	{/each}
</div>
