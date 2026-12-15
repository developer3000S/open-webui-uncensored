<script lang="ts">
	import { WEBUI_NAME } from '$lib/stores';
</script>

<div class="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 p-6 text-center">
	<h1 class="text-2xl font-semibold mb-2">{$WEBUI_NAME}</h1>
	<p class="text-sm text-gray-500 mb-4">An unexpected error occurred.</p>
	<a href="/" class="px-4 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm">
		Return Home
	</a>
</div>
