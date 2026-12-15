<script lang="ts">
	import { onMount } from 'svelte';
	import CalendarView from '$lib/components/calendar/CalendarView.svelte';
	import { getCalendars, getCalendarEvents } from '$lib/apis/calendar';

	let calendars: any[] = [];
	let events: any[] = [];
	let visibleCalendarIds: Set<string> = new Set(['default']);

	onMount(async () => {
		const token = localStorage.token || '';
		calendars = (await getCalendars(token).catch(() => [])) || [];
		const now = new Date();
		const start = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString();
		const end = new Date(now.getFullYear(), now.getMonth() + 2, 0).toISOString();
		events = (await getCalendarEvents(token, start, end).catch(() => [])) || [];
		visibleCalendarIds = new Set(calendars.map((c) => c.id));
	});
</script>

<div class="flex-1 overflow-y-auto p-4">
	<CalendarView {calendars} {events} {visibleCalendarIds} />
</div>
