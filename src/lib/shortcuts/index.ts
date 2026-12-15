export const shortcuts: Record<
	string,
	{
		name: string;
		keys: string[];
		category: string;
		tooltip?: string;
		setting?: { id: string; value: any };
	}
> = {
	NEW_CHAT: {
		name: 'New Chat',
		keys: ['mod', 'shift', 'O'],
		category: 'Chat'
	},
	SEARCH: {
		name: 'Search Chats',
		keys: ['mod', 'K'],
		category: 'Chat'
	},
	FOCUS_INPUT: {
		name: 'Focus Chat Input',
		keys: ['shift', 'Escape'],
		category: 'Chat'
	},
	TOGGLE_SIDEBAR: {
		name: 'Toggle Sidebar',
		keys: ['mod', 'shift', 'S'],
		category: 'Global'
	},
	OPEN_SETTINGS: {
		name: 'Open Settings',
		keys: ['mod', ','],
		category: 'Global'
	},
	SHOW_SHORTCUTS: {
		name: 'Show Shortcuts',
		keys: ['mod', '/'],
		category: 'Global'
	},
	DELETE_CHAT: {
		name: 'Delete Chat',
		keys: ['mod', 'shift', 'Backspace'],
		category: 'Chat'
	},
	COPY_LAST_RESPONSE: {
		name: 'Copy Last Response',
		keys: ['mod', 'shift', 'C'],
		category: 'Chat'
	},
	NEW_TEMPORARY_CHAT: {
		name: 'New Temporary Chat',
		keys: ['mod', 'shift', 'T'],
		category: 'Chat'
	},
	TOGGLE_MODEL_SELECTOR: {
		name: 'Toggle Model Selector',
		keys: ['mod', 'shift', 'M'],
		category: 'Chat'
	}
};
