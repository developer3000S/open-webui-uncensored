<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let userIds: string[] = [];
	export let groupIds: string[] = [];
	export let includeGroups = false;
	export let users: any[] = [];
	export let groups: any[] = [];
</script>

<div class="space-y-2 text-sm">
	{#if users.length === 0 && (!includeGroups || groups.length === 0)}
		<div class="text-xs text-gray-500">{$i18n.t('No members available to select.')}</div>
	{/if}
</div>
