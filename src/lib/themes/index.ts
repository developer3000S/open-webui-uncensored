export type AccentTheme = {
	id: string;
	name: string;
	primary: string;
	secondary: string;
};

export const ACCENT_THEMES: AccentTheme[] = [
	{ id: 'default', name: 'Default', primary: '#171717', secondary: '#737373' },
	{ id: 'ocean', name: 'Ocean Blue', primary: '#0284c7', secondary: '#38bdf8' },
	{ id: 'emerald', name: 'Emerald', primary: '#059669', secondary: '#34d399' },
	{ id: 'amber', name: 'Amber', primary: '#d97706', secondary: '#fbbf24' },
	{ id: 'rose', name: 'Rose', primary: '#e11d48', secondary: '#fb7185' },
	{ id: 'violet', name: 'Violet', primary: '#7c3aed', secondary: '#a78bfa' }
];

export const getStoredAccentTheme = (): string => {
	if (typeof localStorage === 'undefined') return 'default';
	return localStorage.getItem('accentTheme') || 'default';
};

export const applyAccentTheme = (themeId: string): void => {
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem('accentTheme', themeId);
	}
	if (typeof document !== 'undefined') {
		const found = ACCENT_THEMES.find((t) => t.id === themeId) || ACCENT_THEMES[0];
		document.documentElement.style.setProperty('--accent-primary', found.primary);
		document.documentElement.style.setProperty('--accent-secondary', found.secondary);
		document.documentElement.dataset.accentTheme = found.id;
	}
};
