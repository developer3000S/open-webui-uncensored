<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Dropdown from '$lib/components/common/Dropdown.svelte';
	import { DropdownMenu } from 'bits-ui';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let chat: any = null;
	export let shareEnabled = false;
	export let readOnly = false;
	export let scrollToTop: () => void = () => {};
	export let shareHandler: () => void = () => {};
	export let archiveChatHandler: () => void = () => {};
	export let deleteChatHandler: () => void = () => {};
	export let downloadHandler: (type: string) => void = () => {};
	export let copyChatHandler: () => void = () => {};
	export let cloneChatHandler: () => void = () => {};
	export let moveChatHandler: (id: string, folderId: string) => void = () => {};
	export let showOverviewHandler: () => void = () => {};
	export let chatInfoHandler: () => void = () => {};

	let show = false;
</script>

<Dropdown bind:show>
	<slot />
	<div slot="content">
		<DropdownMenu.Content
			class="w-48 rounded-xl px-1.5 py-1.5 z-50 bg-white dark:bg-gray-850 dark:text-white shadow-lg border border-gray-100 dark:border-gray-800"
			sideOffset={4}
			align="end"
		>
			{#if shareEnabled}
				<DropdownMenu.Item
					class="flex items-center px-3 py-1.5 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
					onSelect={shareHandler}
				>
					{$i18n.t('Share')}
				</DropdownMenu.Item>
			{/if}
			{#if !readOnly && chat?.id}
				<DropdownMenu.Item
					class="flex items-center px-3 py-1.5 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
					onSelect={cloneChatHandler}
				>
					{$i18n.t('Clone')}
				</DropdownMenu.Item>
				<DropdownMenu.Item
					class="flex items-center px-3 py-1.5 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
					onSelect={archiveChatHandler}
				>
					{$i18n.t('Archive')}
				</DropdownMenu.Item>
				<DropdownMenu.Item
					class="flex items-center px-3 py-1.5 text-sm cursor-pointer text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
					onSelect={deleteChatHandler}
				>
					{$i18n.t('Delete')}
				</DropdownMenu.Item>
			{/if}
		</DropdownMenu.Content>
	</div>
</Dropdown>
