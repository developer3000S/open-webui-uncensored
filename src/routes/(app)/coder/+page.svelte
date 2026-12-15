<script lang="ts">
	import { onMount } from 'svelte';
	import RepoPanel from '$lib/components/coder/RepoPanel.svelte';

	let token = '';
	onMount(() => {
		token = localStorage.token || '';
	});
</script>

<div class="flex-1 overflow-y-auto p-4">
	<RepoPanel {token} />
</div>
