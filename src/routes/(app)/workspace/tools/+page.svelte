<script lang="ts">
	import { tools } from '$lib/stores';
</script>

<div class="max-w-3xl mx-auto space-y-4">
	<h1 class="text-lg font-semibold">Tools</h1>
	{#if ($tools || []).length === 0}
		<p class="text-sm text-gray-500">No custom tools registered.</p>
	{:else}
		<div class="space-y-2">
			{#each $tools || [] as t}
				<div class="p-3 rounded-xl border border-gray-100 dark:border-gray-850">
					<div class="font-medium text-sm">{t.name}</div>
					<div class="text-xs text-gray-500">{t.meta?.description || ''}</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
