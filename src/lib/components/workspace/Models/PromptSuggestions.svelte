<script lang="ts">
	export let promptSuggestions: { title: string[]; content: string }[] = [];
</script>

<div class="space-y-2">
	{#each promptSuggestions as s, idx}
		<div class="flex gap-2 items-center">
			<input
				type="text"
				bind:value={s.content}
				placeholder="Prompt suggestion..."
				class="flex-1 px-2.5 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-850 text-xs outline-none"
			/>
			<button
				type="button"
				class="text-xs text-red-500 px-2"
				on:click={() => (promptSuggestions = promptSuggestions.filter((_, i) => i !== idx))}
			>
				Remove
			</button>
		</div>
	{/each}
	<button
		type="button"
		class="text-xs px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800"
		on:click={() => (promptSuggestions = [...promptSuggestions, { title: ['', ''], content: '' }])}
	>
		+ Add Suggestion
	</button>
</div>
