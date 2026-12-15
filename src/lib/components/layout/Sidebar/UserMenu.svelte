<script lang="ts">
	import { createEventDispatcher, getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import { goto } from '$app/navigation';
	import { DropdownMenu } from 'bits-ui';
	import Dropdown from '$lib/components/common/Dropdown.svelte';
	import { showSettings, showShortcuts, user } from '$lib/stores';

	const i18n = getContext<Writable<i18nType>>('i18n');
	const dispatch = createEventDispatcher();

	export let show = false;
	export let role = '';
	export let className = 'w-[240px]';
	export let help = false;
</script>

<Dropdown bind:show>
	<slot />
	<div slot="content">
		<DropdownMenu.Content
			class="{className} rounded-xl px-1.5 py-1.5 z-50 bg-white dark:bg-gray-850 dark:text-white shadow-lg border border-gray-100 dark:border-gray-800"
			sideOffset={6}
			align="end"
		>
			<DropdownMenu.Item
				class="flex items-center px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
				onSelect={() => showSettings.set(true)}
			>
				{$i18n.t('Settings')}
			</DropdownMenu.Item>
			<DropdownMenu.Item
				class="flex items-center px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
				onSelect={() => dispatch('show', 'archived-chat')}
			>
				{$i18n.t('Archived Chats')}
			</DropdownMenu.Item>
			{#if role === 'admin'}
				<DropdownMenu.Item
					class="flex items-center px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
					onSelect={() => goto('/admin')}
				>
					{$i18n.t('Admin Panel')}
				</DropdownMenu.Item>
			{/if}
			<DropdownMenu.Item
				class="flex items-center px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
				onSelect={() => goto('/workspace')}
			>
				{$i18n.t('Workspace')}
			</DropdownMenu.Item>
			{#if help}
				<DropdownMenu.Item
					class="flex items-center px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
					onSelect={() => showShortcuts.set(true)}
				>
					{$i18n.t('Keyboard Shortcuts')}
				</DropdownMenu.Item>
			{/if}
			<div class="h-px bg-gray-100 dark:bg-gray-800 my-1"></div>
			<DropdownMenu.Item
				class="flex items-center px-3 py-2 text-sm cursor-pointer text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
				onSelect={() => {
					localStorage.removeItem('token');
					user.set(undefined);
					goto('/auth');
				}}
			>
				{$i18n.t('Sign Out')}
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</div>
</Dropdown>
