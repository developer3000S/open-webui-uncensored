<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let edit = false;
	export let model: any = null;
	export let preset = true;
	export let clone = false;
	export let onSubmit: (model: any) => void | Promise<void> = () => {};
	export let onBack: () => void | Promise<void> = () => {};

	let id = model?.id || '';
	let name = model?.name || '';
	let base_model_id = model?.base_model_id || '';
	let description = model?.meta?.description || '';
	let system = model?.params?.system || '';
</script>

<form
	class="space-y-4 max-w-2xl mx-auto p-4 dark:text-gray-100"
	on:submit|preventDefault={async () => {
		await onSubmit({
			id: id || name.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
			name,
			base_model_id: base_model_id || null,
			meta: {
				...(model?.meta || {}),
				description
			},
			params: {
				...(model?.params || {}),
				system
			},
			is_active: true
		});
	}}
>
	<div class="flex items-center justify-between">
		<div class="text-lg font-medium">
			{edit ? $i18n.t('Edit Model') : $i18n.t('Create Model')}
		</div>
		{#if edit}
			<button
				type="button"
				on:click={onBack}
				class="px-3 py-1 rounded-lg text-xs bg-gray-100 dark:bg-gray-800"
			>
				{$i18n.t('Back')}
			</button>
		{/if}
	</div>
	<div>
		<label for="model-editor-name" class="block text-xs font-medium mb-1">{$i18n.t('Name')}</label>
		<input
			id="model-editor-name"
			type="text"
			bind:value={name}
			required
			class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none"
		/>
	</div>
	<div>
		<label for="model-editor-id" class="block text-xs font-medium mb-1">{$i18n.t('ID')}</label>
		<input
			id="model-editor-id"
			type="text"
			bind:value={id}
			disabled={edit && !clone}
			class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none"
		/>
	</div>
	<div>
		<label for="model-editor-description" class="block text-xs font-medium mb-1">{$i18n.t('Description')}</label>
		<input
			id="model-editor-description"
			type="text"
			bind:value={description}
			class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none"
		/>
	</div>
	<div>
		<label for="model-editor-system" class="block text-xs font-medium mb-1">{$i18n.t('System Prompt')}</label>
		<textarea
			id="model-editor-system"
			rows="4"
			bind:value={system}
			class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-850 text-sm outline-none"
		></textarea>
	</div>
	<div class="flex justify-end">
		<button
			type="submit"
			class="px-4 py-2 rounded-full text-sm font-medium bg-black text-white dark:bg-white dark:text-black"
		>
			{$i18n.t('Save')}
		</button>
	</div>
</form>
