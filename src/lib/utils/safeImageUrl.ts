export const safeImageUrl = (url: string): string | null => {
	if (!url || typeof url !== 'string') return null;
	const trimmed = url.trim();
	if (
		trimmed.startsWith('http://') ||
		trimmed.startsWith('https://') ||
		trimmed.startsWith('/') ||
		trimmed.startsWith('data:image/') ||
		trimmed.startsWith('blob:')
	) {
		return trimmed;
	}
	return null;
};
