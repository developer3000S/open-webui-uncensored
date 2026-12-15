<script lang="ts">
	import { onMount, getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import {
		user,
		models,
		chats,
		pinnedChats,
		folders,
		tags,
		banners,
		tools,
		skills,
		functions,
		channels,
		showSidebar,
		showSettings,
		showShortcuts,
		showArchivedChats,
		currentChatPage,
		mobile,
		WEBUI_NAME,
		temporaryChatEnabled,
		chatId
	} from '$lib/stores';
	import { getModels } from '$lib/apis';
	import { getBanners } from '$lib/apis/configs';
	import { getChatList, getPinnedChatList, getAllTags } from '$lib/apis/chats';
	import { getFolders } from '$lib/apis/folders';
	import { getTools } from '$lib/apis/tools';
	import { getSkills } from '$lib/apis/skills';
	import { getFunctions } from '$lib/apis/functions';
	import { getChannels } from '$lib/apis/channels';

	import SettingsModal from '$lib/components/chat/SettingsModal.svelte';
	import ShortcutsModal from '$lib/components/chat/ShortcutsModal.svelte';
	import ArchivedChatsModal from '$lib/components/layout/ArchivedChatsModal.svelte';
	import Plus from '$lib/components/icons/Plus.svelte';
	import Search from '$lib/components/icons/Search.svelte';
	import SidebarIcon from '$lib/components/icons/Sidebar.svelte';
	import Folder from '$lib/components/icons/Folder.svelte';
	import Note from '$lib/components/icons/Note.svelte';
	import Cube from '$lib/components/icons/Cube.svelte';
	import Cog6 from '$lib/components/icons/Cog6.svelte';

	const i18n = getContext<Writable<i18nType>>('i18n');

	let searchQuery = '';

	const refreshData = async () => {
		const token = localStorage.token || '';
		await Promise.allSettled([
			getModels(token).then((res) => models.set(res || [])),
			getChatList(token, $currentChatPage).then((res) => chats.set(res || [])),
			getPinnedChatList(token).then((res) => pinnedChats.set(res || [])),
			getFolders(token).then((res) => folders.set(res || [])),
			getAllTags(token).then((res) => tags.set(res || [])),
			getBanners(token).then((res) => banners.set(res || [])),
			getTools(token).then((res) => tools.set(res || [])),
			getSkills(token).then((res) => skills.set(res || [])),
			getFunctions(token).then((res) => functions.set(res || [])),
			getChannels(token).then((res) => channels.set(res || []))
		]);
	};

	onMount(() => {
		if (!$mobile) showSidebar.set(true);
		refreshData();
	});

	$: filteredChats = ($chats || []).filter(
		(c) => !searchQuery || (c.title || '').toLowerCase().includes(searchQuery.toLowerCase())
	);
</script>

<SettingsModal bind:show={$showSettings} />
<ShortcutsModal bind:show={$showShortcuts} />
<ArchivedChatsModal
	bind:show={$showArchivedChats}
	onUpdate={refreshData}
/>

<div class="relative flex h-screen max-h-[100dvh] w-full overflow-hidden bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
	{#if $showSidebar}
		<aside class="w-64 flex-none bg-gray-50 dark:bg-gray-950 border-r border-gray-100 dark:border-gray-850 flex flex-col h-full select-none z-30">
			<div class="p-3 flex items-center justify-between">
				<a
					href="/"
					class="flex items-center gap-2 font-semibold text-sm px-1.5 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850"
					on:click={() => {
						chatId.set('');
						temporaryChatEnabled.set(false);
					}}
				>
					<img src="/static/favicon.png" alt="logo" class="size-6 rounded-full dark:invert" />
					<span>{$WEBUI_NAME}</span>
				</a>
				<button
					class="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850"
					on:click={() => showSidebar.set(false)}
					aria-label="Close Sidebar"
				>
					<SidebarIcon className="size-4" />
				</button>
			</div>

			<div class="px-3 pb-2">
				<button
					class="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-850 text-sm font-medium transition"
					on:click={() => {
						chatId.set('');
						temporaryChatEnabled.set(false);
						goto('/');
					}}
				>
					<Plus className="size-4" />
					<span>{$i18n.t('New Chat')}</span>
				</button>
			</div>

			<div class="px-3 pb-2 space-y-0.5 text-xs">
				<a href="/workspace" class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850 {page.url.pathname.startsWith('/workspace') ? 'bg-gray-200/70 dark:bg-gray-850 font-medium' : ''}">
					<Cube className="size-4" />
					<span>{$i18n.t('Workspace')}</span>
				</a>
				<a href="/notes" class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850 {page.url.pathname.startsWith('/notes') ? 'bg-gray-200/70 dark:bg-gray-850 font-medium' : ''}">
					<Note className="size-4" />
					<span>{$i18n.t('Notes')}</span>
				</a>
				<a href="/calendar" class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850 {page.url.pathname.startsWith('/calendar') ? 'bg-gray-200/70 dark:bg-gray-850 font-medium' : ''}">
					<Folder className="size-4" />
					<span>{$i18n.t('Calendar')}</span>
				</a>
				<a href="/playground" class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850 {page.url.pathname.startsWith('/playground') ? 'bg-gray-200/70 dark:bg-gray-850 font-medium' : ''}">
					<Cog6 className="size-4" />
					<span>{$i18n.t('Playground')}</span>
				</a>
				{#if $user?.role === 'admin'}
					<a href="/admin" class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-850 {page.url.pathname.startsWith('/admin') ? 'bg-gray-200/70 dark:bg-gray-850 font-medium' : ''}">
						<Cog6 className="size-4" />
						<span>{$i18n.t('Admin Panel')}</span>
					</a>
				{/if}
			</div>

			<div class="px-3 py-1.5">
				<div class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-900">
					<Search className="size-3.5 text-gray-500" />
					<input
						type="text"
						bind:value={searchQuery}
						placeholder={$i18n.t('Search')}
						class="w-full bg-transparent text-xs outline-none"
					/>
				</div>
			</div>

			<div class="flex-1 overflow-y-auto px-3 py-1 space-y-0.5">
				{#each filteredChats as c (c.id)}
					<a
						href="/c/{c.id}"
						class="block px-2.5 py-1.5 rounded-lg text-sm truncate hover:bg-gray-100 dark:hover:bg-gray-850 {page.params?.id === c.id ? 'bg-gray-200/70 dark:bg-gray-850 font-medium' : ''}"
					>
						{c.title || 'New Chat'}
					</a>
				{/each}
			</div>

			<div class="p-3 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between">
				<button
					class="flex items-center gap-2 text-sm truncate hover:opacity-80"
					on:click={() => showSettings.set(true)}
				>
					<img src={$user?.profile_image_url || '/static/user.png'} alt="user" class="size-7 rounded-full object-cover" />
					<span class="truncate font-medium">{$user?.name || 'Admin'}</span>
				</button>
			</div>
		</aside>
	{/if}

	<main class="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
		<slot />
	</main>
</div>
