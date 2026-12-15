<script lang="ts">
	import { onMount } from 'svelte';
	import {
		getAutomationItems,
		createAutomation,
		type AutomationResponse
	} from '$lib/apis/automations';
	import AutomationEditor from '$lib/components/automations/AutomationEditor.svelte';

	let automations: AutomationResponse[] = [];
	let selected: AutomationResponse | null = null;
	let name = '';
	let prompt = '';
	let loading = true;

	const load = async () => {
		loading = true;
		try {
			const res = await getAutomationItems(localStorage.token || '', null, null, 1);
			automations = res?.items || [];
			if (!selected && automations.length > 0) {
				selected = automations[0];
			}
		} catch {
			automations = [];
		} finally {
			loading = false;
		}
	};

	onMount(load);
</script>

<div class="flex-1 overflow-y-auto p-4 max-w-4xl mx-auto w-full space-y-4">
	{#if selected}
		<div class="flex items-center justify-between">
			<button
				type="button"
				class="text-xs px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-850"
				on:click={() => (selected = null)}
			>
				All Automations
			</button>
		</div>
		<AutomationEditor automation={selected} />
	{:else}
		<h1 class="text-xl font-semibold">Automations</h1>
		<form
			class="space-y-2 p-4 rounded-xl bg-gray-50 dark:bg-gray-850"
			on:submit|preventDefault={async () => {
				if (!name || !prompt) return;
				const created = await createAutomation(localStorage.token || '', {
					name,
					data: { prompt, model_id: 'gpt-4o-mini', rrule: 'FREQ=DAILY;INTERVAL=1' },
					is_active: true
				});
				name = '';
				prompt = '';
				await load();
				if (created) selected = created;
			}}
		>
			<input
				bind:value={name}
				placeholder="Automation name..."
				class="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-900 text-sm outline-none"
			/>
			<textarea
				bind:value={prompt}
				rows="3"
				placeholder="Prompt to execute..."
				class="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-900 text-sm outline-none"
			></textarea>
			<button
				type="submit"
				class="px-4 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm"
			>
				Create Automation
			</button>
		</form>

		{#if loading}
			<div class="text-sm text-gray-500">Loading...</div>
		{:else if automations.length === 0}
			<div class="text-sm text-gray-500">No automations configured yet.</div>
		{:else}
			<div class="space-y-2">
				{#each automations as item (item.id)}
					<button
						type="button"
						class="w-full text-left p-3 rounded-xl border border-gray-100 dark:border-gray-850 hover:bg-gray-50 dark:hover:bg-gray-850"
						on:click={() => (selected = item)}
					>
						<div class="font-medium text-sm">{item.name}</div>
						<div class="text-xs text-gray-500 truncate">{item.data?.prompt || ''}</div>
					</button>
				{/each}
			</div>
		{/if}
	{/if}
</div>
