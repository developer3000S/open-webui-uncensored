<script lang="ts">
	import { page } from '$app/state';
</script>

<div class="flex flex-col h-full w-full overflow-hidden">
	<div class="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 dark:border-gray-850 text-sm">
		<a href="/admin/users" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/admin/users') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Users</a>
		<a href="/admin/evaluations" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/admin/evaluations') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Evaluations</a>
		<a href="/admin/functions" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/admin/functions') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Functions</a>
		<a href="/admin/analytics" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/admin/analytics') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Analytics</a>
		<a href="/admin/settings" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/admin/settings') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Settings</a>
	</div>
	<div class="flex-1 overflow-y-auto p-4">
		<slot />
	</div>
</div>
