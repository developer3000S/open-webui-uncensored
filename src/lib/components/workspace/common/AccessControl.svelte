<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let accessGrants: any[] = [];
	export let accessRoles: string[] = ['read'];
	export let share = true;
	export let sharePublic = true;
	export let shareUsers = true;
	export let onChange: (grants: any[]) => void = () => {};

	$: isPublic = accessGrants?.some((g) => g.principal_type === 'user' && g.principal_id === '*');
</script>

<div class="space-y-2 text-sm">
	<div class="flex items-center justify-between">
		<span>{$i18n.t('Visibility')}</span>
		<div class="flex gap-2">
			<button
				type="button"
				class="px-3 py-1 rounded-lg text-xs {!isPublic ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-gray-100 dark:bg-gray-800'}"
				on:click={() => {
					accessGrants = [];
					onChange(accessGrants);
				}}
			>
				{$i18n.t('Private')}
			</button>
			{#if sharePublic}
				<button
					type="button"
					class="px-3 py-1 rounded-lg text-xs {isPublic ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-gray-100 dark:bg-gray-800'}"
					on:click={() => {
						accessGrants = accessRoles.map((permission) => ({
							principal_type: 'user',
							principal_id: '*',
							permission
						}));
						onChange(accessGrants);
					}}
				>
					{$i18n.t('Public')}
				</button>
			{/if}
		</div>
	</div>
</div>
