<script lang="ts">
	export let availableFeatures: string[] = [];
	export let featureIds: string[] = [];

	const toggle = (id: string) => {
		if (featureIds.includes(id)) {
			featureIds = featureIds.filter((f) => f !== id);
		} else {
			featureIds = [...featureIds, id];
		}
	};
</script>

<div class="flex flex-wrap gap-2">
	{#each availableFeatures as feat}
		<label class="flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg bg-gray-50 dark:bg-gray-850 cursor-pointer">
			<input type="checkbox" checked={featureIds.includes(feat)} on:change={() => toggle(feat)} />
			<span>{feat}</span>
		</label>
	{/each}
</div>
