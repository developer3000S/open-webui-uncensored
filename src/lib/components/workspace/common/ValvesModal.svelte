<script lang="ts">
	import { createEventDispatcher, getContext } from 'svelte';
	import type { Writable } from 'svelte/store';
	import type { i18n as i18nType } from 'i18next';
	import Modal from '$lib/components/common/Modal.svelte';
	import XMark from '$lib/components/icons/XMark.svelte';

	const i18n = getContext<Writable<i18nType>>('i18n');
	const dispatch = createEventDispatcher();

	export let show = false;
	export let type = 'tool';
	export let id: string | null = null;
	export let userValves = false;

	$: if (!show) {
		dispatch('close');
	}
</script>

<Modal bind:show size="sm">
	<div class="p-5 dark:text-gray-100">
		<div class="flex justify-between items-center pb-3">
			<div class="text-lg font-medium">{$i18n.t('Valves')}</div>
			<button type="button" on:click={() => (show = false)} aria-label="Close">
				<XMark className="size-5" />
			</button>
		</div>
		<p class="text-xs text-gray-500 mb-4">
			{type}: {id ?? 'default'} {userValves ? '(User)' : ''}
		</p>
		<div class="flex justify-end">
			<button
				type="button"
				class="px-4 py-1.5 text-sm rounded-full bg-black text-white dark:bg-white dark:text-black"
				on:click={() => {
					dispatch('save');
					show = false;
				}}
			>
				{$i18n.t('Save')}
			</button>
		</div>
	</div>
</Modal>
