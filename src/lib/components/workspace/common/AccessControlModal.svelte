<script lang="ts">
	import { getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';
	import AccessControl from './AccessControl.svelte';

	const i18n = getContext<Writable<i18nType>>('i18n');

	export let show = false;
	export let accessGrants: any[] = [];
	export let accessRoles: string[] = ['read', 'write'];
	export let sharePublic = true;
	export let shareUsers = true;
	export let onChange: (grants: any[]) => void = () => {};
</script>

<Modal bind:show size="sm">
	<div class="p-5 dark:text-gray-100">
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{$i18n.t('Access Control')}</div>
			<button type="button" on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		<AccessControl bind:accessGrants {accessRoles} {sharePublic} {shareUsers} {onChange} />
	</div>
</Modal>
