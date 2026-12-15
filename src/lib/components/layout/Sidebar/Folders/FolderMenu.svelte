<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import { DropdownMenu } from 'bits-ui';
	import Dropdown from '$lib/components/common/Dropdown.svelte';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let align: 'start' | 'center' | 'end' = 'end';
	export let onEdit: () => void = () => {};
	export let onShare: () => void = () => {};
	export let onDelete: () => void = () => {};
	export let onPin: () => void = () => {};
	export let onExport: () => void = () => {};
	export let onCreateSubFolder: () => void = () => {};

	let show = false;
</script>

<Dropdown bind:show>
	<slot />
	<div slot="content">
		<DropdownMenu.Content
			class="w-40 rounded-xl px-1.5 py-1.5 z-50 bg-white dark:bg-gray-850 dark:text-white shadow-lg border border-gray-100 dark:border-gray-800"
			sideOffset={4}
			{align}
		>
			<DropdownMenu.Item
				class="px-3 py-1.5 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
				onSelect={onEdit}
			>
				{$i18n.t('Edit')}
			</DropdownMenu.Item>
			<DropdownMenu.Item
				class="px-3 py-1.5 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
				onSelect={onShare}
			>
				{$i18n.t('Share')}
			</DropdownMenu.Item>
			<DropdownMenu.Item
				class="px-3 py-1.5 text-sm cursor-pointer text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
				onSelect={onDelete}
			>
				{$i18n.t('Delete')}
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</div>
</Dropdown>
