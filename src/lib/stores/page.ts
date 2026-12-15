import { page as statePage } from '$app/state';
import { readable } from 'svelte/store';

export const page = readable(statePage, (set) => {
	const interval = setInterval(() => {
		set(statePage);
	}, 200);
	return () => clearInterval(interval);
});
