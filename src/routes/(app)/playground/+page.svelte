<script lang="ts">
	import { generateOpenAIChatCompletion } from '$lib/apis/openai';
	import { models } from '$lib/stores';

	let prompt = 'Explain how transformers work in 3 bullet points.';
	let output = '';
	let loading = false;

	const run = async () => {
		loading = true;
		try {
			const model = $models[0]?.id || 'open-webui-local';
			const res = await generateOpenAIChatCompletion(localStorage.token, {
				model,
				messages: [{ role: 'user', content: prompt }],
				stream: false
			});
			output = res?.choices?.[0]?.message?.content || JSON.stringify(res, null, 2);
		} finally {
			loading = false;
		}
	};
</script>

<div class="max-w-3xl mx-auto w-full p-6 space-y-4 overflow-y-auto">
	<h1 class="text-xl font-semibold">Playground</h1>
	<textarea bind:value={prompt} rows="5" class="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-850 text-sm outline-none"></textarea>
	<button
		on:click={run}
		disabled={loading}
		class="px-4 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm"
	>
		{loading ? 'Running...' : 'Run'}
	</button>
	{#if output}
		<pre class="p-4 rounded-xl bg-gray-50 dark:bg-gray-850 text-sm whitespace-pre-wrap">{output}</pre>
	{/if}
</div>
