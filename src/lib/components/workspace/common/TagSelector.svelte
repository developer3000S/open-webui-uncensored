<script lang="ts">
	export let value: string = '';
	export let items: { value: string; label: string }[] = [];
	export let placeholder: string = 'All';
	export let onChange: (value: string) => void | Promise<void> = () => {};
</script>

<select
	bind:value
	on:change={() => onChange(value)}
	class="px-2.5 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-850 text-xs dark:text-gray-200 outline-none border border-gray-200 dark:border-gray-800"
>
	<option value="">{placeholder}</option>
	{#each items as item}
		<option value={item.value}>{item.label}</option>
	{/each}
</select>
