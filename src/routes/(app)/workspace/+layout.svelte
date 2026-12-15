<script lang="ts">
	import { page } from '$app/state';
</script>

<div class="flex flex-col h-full w-full overflow-hidden">
	<div class="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 dark:border-gray-850 text-sm">
		<a href="/workspace/models" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/workspace/models') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Models</a>
		<a href="/workspace/knowledge" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/workspace/knowledge') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Knowledge</a>
		<a href="/workspace/prompts" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/workspace/prompts') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Prompts</a>
		<a href="/workspace/tools" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/workspace/tools') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Tools</a>
		<a href="/workspace/skills" class="px-3 py-1 rounded-lg {page.url.pathname.startsWith('/workspace/skills') ? 'bg-gray-100 dark:bg-gray-850 font-medium' : ''}">Skills</a>
	</div>
	<div class="flex-1 overflow-y-auto p-4">
		<slot />
	</div>
</div>
