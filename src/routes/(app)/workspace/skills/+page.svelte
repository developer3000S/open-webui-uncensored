<script lang="ts">
	import { skills } from '$lib/stores';
</script>

<div class="max-w-3xl mx-auto space-y-4">
	<h1 class="text-lg font-semibold">Skills</h1>
	{#if ($skills || []).length === 0}
		<p class="text-sm text-gray-500">No skills registered.</p>
	{:else}
		<div class="space-y-2">
			{#each $skills || [] as s}
				<div class="p-3 rounded-xl border border-gray-100 dark:border-gray-850">
					<div class="font-medium text-sm">{s.name}</div>
					<div class="text-xs text-gray-500">{s.description || ''}</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
