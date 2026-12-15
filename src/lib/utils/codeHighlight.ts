import hljs from 'highlight.js';

export const isCodeFile = (filename: string): boolean => {
	const ext = (filename || '').split('.').pop()?.toLowerCase() || '';
	return [
		'js', 'ts', 'jsx', 'tsx', 'svelte', 'vue', 'py', 'rb', 'go', 'rs', 'java',
		'c', 'cpp', 'h', 'hpp', 'cs', 'php', 'sh', 'bash', 'zsh', 'sql', 'json',
		'yaml', 'yml', 'toml', 'xml', 'html', 'css', 'scss', 'md', 'dockerfile'
	].includes(ext);
};

export const highlightCode = (code: string, lang?: string): string => {
	try {
		if (lang && hljs.getLanguage(lang)) {
			return hljs.highlight(code, { language: lang }).value;
		}
		return hljs.highlightAuto(code).value;
	} catch {
		return code;
	}
};
