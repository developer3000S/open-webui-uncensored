export const setTextScale = (scale: number): void => {
	if (typeof document !== 'undefined') {
		document.documentElement.style.setProperty('--app-text-scale', String(scale || 1));
	}
};
