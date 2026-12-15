<script lang="ts">
	import { goto } from '$app/navigation';
	import { userSignIn, userSignUp } from '$lib/apis/auths';
	import { user, WEBUI_NAME } from '$lib/stores';
	import { toast } from 'svelte-sonner';

	let mode: 'signin' | 'signup' = 'signin';
	let name = '';
	let email = 'admin@localhost';
	let password = 'password';
	let loading = false;

	const submit = async () => {
		loading = true;
		try {
			const res =
				mode === 'signin'
					? await userSignIn(email, password)
					: await userSignUp(name || 'User', email, password, '/static/user.png');
			if (res) {
				localStorage.token = res.token || 'local-admin-token';
				user.set(res);
				await goto('/');
			}
		} catch (e: any) {
			toast.error(String(e));
		} finally {
			loading = false;
		}
	};
</script>

<div class="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 p-4">
	<form
		class="w-full max-w-sm p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 space-y-4"
		on:submit|preventDefault={submit}
	>
		<div class="flex flex-col items-center gap-2">
			<img src="/static/favicon.png" alt="logo" class="size-10 rounded-full dark:invert" />
			<h1 class="text-xl font-semibold">
				{mode === 'signin' ? `Sign in to ${$WEBUI_NAME}` : `Sign up for ${$WEBUI_NAME}`}
			</h1>
		</div>
		{#if mode === 'signup'}
			<div>
				<label for="auth-name" class="block text-xs font-medium mb-1">Name</label>
				<input id="auth-name" type="text" bind:value={name} required class="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-850 text-sm outline-none" />
			</div>
		{/if}
		<div>
			<label for="auth-email" class="block text-xs font-medium mb-1">Email</label>
			<input id="auth-email" type="email" bind:value={email} required class="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-850 text-sm outline-none" />
		</div>
		<div>
			<label for="auth-password" class="block text-xs font-medium mb-1">Password</label>
			<input id="auth-password" type="password" bind:value={password} required class="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-850 text-sm outline-none" />
		</div>
		<button
			type="submit"
			disabled={loading}
			class="w-full py-2.5 rounded-full text-sm font-medium bg-black text-white dark:bg-white dark:text-black"
		>
			{mode === 'signin' ? 'Sign in' : 'Create Account'}
		</button>
		<div class="text-center text-xs text-gray-500">
			{#if mode === 'signin'}
				Don't have an account?
				<button type="button" class="underline ml-1" on:click={() => (mode = 'signup')}>Sign up</button>
			{:else}
				Already have an account?
				<button type="button" class="underline ml-1" on:click={() => (mode = 'signin')}>Sign in</button>
			{/if}
		</div>
	</form>
</div>
