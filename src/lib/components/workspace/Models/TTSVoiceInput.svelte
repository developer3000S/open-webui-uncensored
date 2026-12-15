<script lang="ts">
	export let value: string = '';
	export let voices: any[] = [];
	export let placeholder: string = 'Select a voice';
	export let className: string = 'w-full rounded-lg py-2 px-4 bg-gray-50 dark:text-gray-300 dark:bg-gray-850';
</script>

<input
	type="text"
	bind:value
	{placeholder}
	list="tts-voices-datalist"
	class={className}
/>
<datalist id="tts-voices-datalist">
	{#each voices as v}
		<option value={typeof v === 'string' ? v : v.id || v.name}>{typeof v === 'string' ? v : v.name || v.id}</option>
	{/each}
</datalist>
