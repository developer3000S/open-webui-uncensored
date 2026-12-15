import dayjs from '$lib/dayjs';
import { v4 as uuidv4 } from 'uuid';
import sha256 from 'js-sha256';
import mermaid from 'mermaid';
import { marked } from 'marked';

export const generateUUID = (): string => uuidv4();

export const capitalizeFirstLetter = (str: string): string => {
	if (!str) return '';
	return str.charAt(0).toUpperCase() + str.slice(1);
};

export const nameToId = (name: string): string => {
	return (name || '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
};

export const formatSkillName = (name: string): string => {
	return (name || '')
		.toLowerCase()
		.replace(/[^a-z0-9-]+/g, '-')
		.replace(/^-+|-+$/g, '');
};

export const copyToClipboard = async (
	text: string,
	_image: any = null,
	_copyFormatted: boolean = false
): Promise<boolean> => {
	try {
		if (navigator?.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return true;
		}
		const textarea = document.createElement('textarea');
		textarea.value = text;
		textarea.style.position = 'fixed';
		textarea.style.opacity = '0';
		document.body.appendChild(textarea);
		textarea.select();
		const res = document.execCommand('copy');
		document.body.removeChild(textarea);
		return res;
	} catch {
		return false;
	}
};

export const unescapeHtml = (str: string): string => {
	if (!str) return '';
	const map: Record<string, string> = {
		'&amp;': '&',
		'&lt;': '<',
		'&gt;': '>',
		'&quot;': '"',
		'&#39;': "'",
		'&#x27;': "'",
		'&#x2F;': '/'
	};
	return str.replace(/&(amp|lt|gt|quot|#39|#x27|#x2F);/g, (m) => map[m] || m);
};

export const decodeString = (str: string): string => {
	try {
		return decodeURIComponent(str);
	} catch {
		return str;
	}
};

export const sanitizeResponseContent = (content: string): string => {
	if (!content) return '';
	return content
		.replace(/<\|[a-zA-Z0-9_]+\|>/g, '')
		.trim();
};

export const processResponseContent = (content: string): string => {
	return sanitizeResponseContent(content);
};

export const replaceTokens = (
	content: string,
	modelName?: string,
	userName?: string
): string => {
	if (!content) return '';
	let out = content;
	if (modelName) {
		out = out.replace(/\{\{\s*MODEL\s*\}\}/g, modelName);
	}
	if (userName) {
		out = out.replace(/\{\{\s*USER_NAME\s*\}\}/g, userName);
	}
	out = out.replace(/\{\{\s*CURRENT_DATE\s*\}\}/g, dayjs().format('YYYY-MM-DD'));
	out = out.replace(/\{\{\s*CURRENT_TIME\s*\}\}/g, dayjs().format('HH:mm:ss'));
	out = out.replace(/\{\{\s*CURRENT_DATETIME\s*\}\}/g, dayjs().format('YYYY-MM-DD HH:mm:ss'));
	return out;
};

export const replaceOutsideCode = (
	text: string,
	replacer: (chunk: string) => string
): string => {
	if (!text) return '';
	const parts = text.split(/(```[\s\S]*?```|`[^`]*`)/g);
	return parts.map((p, i) => (i % 2 === 1 ? p : replacer(p))).join('');
};

export const processDetails = (content: string): string => {
	if (!content) return '';
	return content.replace(/<details[^>]*>[\s\S]*?<\/details>/gi, '').trim();
};

export const removeDetails = (content: string, types?: string[]): string => {
	if (!content) return '';
	if (!types || types.length === 0) return processDetails(content);
	let out = content;
	for (const t of types) {
		const re = new RegExp(`<details[^>]*type=["']?${t}["']?[^>]*>[\\s\\S]*?<\\/details>`, 'gi');
		out = out.replace(re, '');
	}
	return out.trim();
};

export const removeAllDetails = (content: string): string => {
	return processDetails(content);
};

export const getMessageContentParts = (
	content: string,
	splitOn: string = 'punctuation',
	extra?: any
): string[] => {
	if (!content) return [];
	const clean = removeAllDetails(content);
	if (!clean) return [];
	if (splitOn === 'none') return [clean];
	if (splitOn === 'paragraphs') {
		return clean
			.split(/\n{2,}/)
			.map((s) => s.trim())
			.filter(Boolean);
	}
	return clean
		.split(/(?<=[.!?])\s+|\n+/)
		.map((s) => s.trim())
		.filter(Boolean);
};

export const getCodeBlockContents = (content: string): { lang: string; code: string }[] => {
	if (!content) return [];
	const blocks: { lang: string; code: string }[] = [];
	const re = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
	let m: RegExpExecArray | null;
	while ((m = re.exec(content)) !== null) {
		blocks.push({ lang: m[1] || '', code: m[2] || '' });
	}
	return blocks;
};

export const createMessagesList = (history: any, messageId: string | null): any[] => {
	if (!history || !history.messages || !messageId) return [];
	const messages: any[] = [];
	let currentId: string | null = messageId;
	const visited = new Set<string>();
	while (currentId && history.messages[currentId] && !visited.has(currentId)) {
		visited.add(currentId);
		const msg = history.messages[currentId];
		messages.unshift(msg);
		currentId = msg.parentId ?? null;
	}
	return messages;
};

export const convertMessagesToHistory = (messages: any[]): { messages: Record<string, any>; currentId: string | null } => {
	const history: { messages: Record<string, any>; currentId: string | null } = {
		messages: {},
		currentId: null
	};
	let parentId: string | null = null;
	for (const msg of messages || []) {
		const id = msg.id || generateUUID();
		history.messages[id] = {
			...msg,
			id,
			parentId,
			childrenIds: []
		};
		if (parentId && history.messages[parentId]) {
			history.messages[parentId].childrenIds.push(id);
		}
		parentId = id;
		history.currentId = id;
	}
	return history;
};

export const sanitizeHistory = (history: any): any => {
	if (!history || !history.messages) return history;
	const cleanMessages: Record<string, any> = {};
	for (const [id, msg] of Object.entries<any>(history.messages)) {
		if (msg && typeof msg === 'object') {
			cleanMessages[id] = {
				...msg,
				childrenIds: (msg.childrenIds || []).filter((cid: string) => Boolean(history.messages[cid]))
			};
		}
	}
	return { ...history, messages: cleanMessages };
};

export const splitStream = (splitOn: string) => {
	let buffer = '';
	return new TransformStream<string, string>({
		transform(chunk, controller) {
			buffer += chunk;
			const parts = buffer.split(splitOn);
			parts.slice(0, -1).forEach((part) => controller.enqueue(part));
			buffer = parts[parts.length - 1];
		},
		flush(controller) {
			if (buffer) controller.enqueue(buffer);
		}
	});
};

export const formatDate = (date: number | string | Date): string => {
	if (!date) return '';
	const ts = typeof date === 'number' && date < 1e12 ? date * 1000 : date;
	return dayjs(ts).format('lll');
};

export const getFormattedDate = (date?: number | string | Date): string => {
	return dayjs(date).format('YYYY-MM-DD');
};

export const getFormattedTime = (date?: number | string | Date): string => {
	return dayjs(date).format('HH:mm:ss');
};

export const getCurrentDateTime = (): string => {
	return dayjs().format('YYYY-MM-DD HH:mm:ss');
};

export const getTimeRange = (timestamp: number): string => {
	const ts = timestamp < 1e12 ? timestamp * 1000 : timestamp;
	const d = dayjs(ts);
	if (d.isToday()) return 'Today';
	if (d.isYesterday()) return 'Yesterday';
	const diffDays = dayjs().diff(d, 'day');
	if (diffDays <= 7) return 'Previous 7 days';
	if (diffDays <= 30) return 'Previous 30 days';
	return d.format('MMMM YYYY');
};

export const getAge = (timestamp: number): string => {
	const ts = timestamp < 1e12 ? timestamp * 1000 : timestamp;
	return dayjs(ts).fromNow();
};

export const getWeekday = (date?: number | string | Date): string => {
	return dayjs(date).format('dddd');
};

export const getUserTimezone = (): string => {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone;
	} catch {
		return 'UTC';
	}
};

export const getUserPosition = async (): Promise<string> => {
	return new Promise((resolve) => {
		if (typeof navigator === 'undefined' || !navigator.geolocation) {
			resolve('');
			return;
		}
		navigator.geolocation.getCurrentPosition(
			(pos) => resolve(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`),
			() => resolve(''),
			{ timeout: 5000 }
		);
	});
};

export const formatFileSize = (bytes: number): string => {
	if (!bytes || bytes === 0) return '0 B';
	const k = 1024;
	const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export const formatNumber = (num: number): string => {
	return new Intl.NumberFormat().format(num || 0);
};

export const approximateToHumanReadable = (nanoseconds: number): string => {
	const seconds = Math.floor((nanoseconds / 1e9) % 60);
	const minutes = Math.floor((nanoseconds / (1e9 * 60)) % 60);
	const hours = Math.floor(nanoseconds / (1e9 * 3600));
	if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
	if (minutes > 0) return `${minutes}m ${seconds}s`;
	return `${seconds}s`;
};

export const getLineCount = (text: string): number => {
	if (!text) return 0;
	return text.split('\n').length;
};

export const compareVersion = (v1: string, v2: string): number => {
	const p1 = (v1 || '0').replace(/^v/, '').split('.').map(Number);
	const p2 = (v2 || '0').replace(/^v/, '').split('.').map(Number);
	for (let i = 0; i < Math.max(p1.length, p2.length); i++) {
		const a = p1[i] || 0;
		const b = p2[i] || 0;
		if (a > b) return 1;
		if (a < b) return -1;
	}
	return 0;
};

export const calculateSHA256 = async (file: File | Blob): Promise<string> => {
	const buffer = await file.arrayBuffer();
	return sha256.sha256(buffer);
};

export const blobToFile = (blob: Blob, fileName: string): File => {
	return new File([blob], fileName, { type: blob.type });
};

export const compressImage = async (
	imageUrl: string,
	maxWidth?: number,
	maxHeight?: number
): Promise<string> => {
	return new Promise((resolve) => {
		const img = new Image();
		img.onload = () => {
			let w = img.width;
			let h = img.height;
			if (maxWidth && w > maxWidth) {
				h = Math.round((h * maxWidth) / w);
				w = maxWidth;
			}
			if (maxHeight && h > maxHeight) {
				w = Math.round((w * maxHeight) / h);
				h = maxHeight;
			}
			const canvas = document.createElement('canvas');
			canvas.width = w;
			canvas.height = h;
			const ctx = canvas.getContext('2d');
			if (!ctx) {
				resolve(imageUrl);
				return;
			}
			ctx.drawImage(img, 0, 0, w, h);
			resolve(canvas.toDataURL('image/jpeg', 0.85));
		};
		img.onerror = () => resolve(imageUrl);
		img.src = imageUrl;
	});
};

export const convertHeicToJpeg = async (file: File): Promise<File> => {
	return file;
};

export const canvasPixelTest = (): boolean => {
	try {
		const canvas = document.createElement('canvas');
		canvas.width = 1;
		canvas.height = 1;
		const ctx = canvas.getContext('2d');
		return Boolean(ctx);
	} catch {
		return false;
	}
};

export const generateInitialsImage = (name: string): string => {
	try {
		const canvas = document.createElement('canvas');
		canvas.width = 100;
		canvas.height = 100;
		const ctx = canvas.getContext('2d');
		if (!ctx) return '/static/user.png';
		ctx.fillStyle = '#2563eb';
		ctx.fillRect(0, 0, 100, 100);
		ctx.fillStyle = '#ffffff';
		ctx.font = 'bold 42px sans-serif';
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		const initials = (name || 'U')
			.split(/\s+/)
			.map((p) => p[0])
			.join('')
			.slice(0, 2)
			.toUpperCase();
		ctx.fillText(initials, 50, 52);
		return canvas.toDataURL('image/png');
	} catch {
		return '/static/user.png';
	}
};

export const isValidHttpUrl = (str: string): boolean => {
	try {
		const u = new URL(str);
		return u.protocol === 'http:' || u.protocol === 'https:';
	} catch {
		return false;
	}
};

export const isYoutubeUrl = (str: string): boolean => {
	return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(str || '');
};

export const extractCurlyBraceWords = (text: string): string[] => {
	if (!text) return [];
	const matches = text.match(/\{\{([^}]+)\}\}/g) || [];
	return [...new Set(matches.map((m) => m.slice(2, -2).trim()))];
};

export const getPromptVariables = (
	userName?: string,
	userLocation?: string,
	userEmail?: string
): Record<string, string> => {
	return {
		'{{USER_NAME}}': userName || 'User',
		'{{USER_LOCATION}}': userLocation || 'Unknown',
		'{{USER_EMAIL}}': userEmail || '',
		'{{CURRENT_DATE}}': getFormattedDate(),
		'{{CURRENT_TIME}}': getFormattedTime(),
		'{{CURRENT_DATETIME}}': getCurrentDateTime(),
		'{{CURRENT_WEEKDAY}}': getWeekday(),
		'{{CURRENT_TIMEZONE}}': getUserTimezone(),
		'{{USER_LANGUAGE}}': typeof navigator !== 'undefined' ? navigator.language || 'en-US' : 'en-US'
	};
};

export const extractInputVariables = (text: string): Record<string, any> => {
	const vars = extractCurlyBraceWords(text);
	const res: Record<string, any> = {};
	for (const v of vars) {
		const [name] = v.split('|').map((s) => s.trim());
		res[name] = { type: 'text' };
	}
	return res;
};

export const extractFrontmatter = (content: string): Record<string, any> => {
	if (!content || !content.startsWith('---')) return {};
	const end = content.indexOf('\n---', 3);
	if (end === -1) return {};
	const block = content.slice(3, end).trim();
	const out: Record<string, any> = {};
	for (const line of block.split('\n')) {
		const idx = line.indexOf(':');
		if (idx > 0) {
			out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
		}
	}
	return out;
};

export const removeLastWordFromString = (str: string, word: string): string => {
	if (!str) return '';
	if (str.endsWith(word)) {
		return str.slice(0, -word.length);
	}
	return str;
};

export const extractContentFromFile = async (file: File): Promise<string> => {
	try {
		return await file.text();
	} catch {
		return '';
	}
};

export const displayFileHandler = (
	path: string,
	stores: { showControls?: any; showFileNavPath?: any }
) => {
	if (stores?.showFileNavPath) stores.showFileNavPath.set(path);
	if (stores?.showControls) stores.showControls.set(true);
};

export const getImportOrigin = (data: any): string => {
	if (Array.isArray(data) && data[0]?.mapping) return 'openai';
	return 'webui';
};

export const convertOpenAIChats = (data: any[]): any[] => {
	return (data || []).map((c: any) => ({
		id: c.id || generateUUID(),
		title: c.title || 'Imported Chat',
		messages: [],
		history: { messages: {}, currentId: null }
	}));
};

export const convertOpenApiToToolPayload = (spec: any): any[] => {
	if (!spec || !spec.paths) return [];
	const tools: any[] = [];
	for (const [path, methods] of Object.entries<any>(spec.paths)) {
		for (const [method, op] of Object.entries<any>(methods || {})) {
			if (['get', 'post', 'put', 'delete', 'patch'].includes(method.toLowerCase())) {
				tools.push({
					name: op.operationId || `${method}_${path.replace(/[^a-zA-Z0-9]/g, '_')}`,
					description: op.summary || op.description || `${method.toUpperCase()} ${path}`,
					parameters: { type: 'object', properties: {} }
				});
			}
		}
	}
	return tools;
};

export const initMermaid = () => {
	try {
		mermaid.initialize({ startOnLoad: false, theme: 'default' });
	} catch {
		// ignore
	}
};

export const renderMermaidDiagram = async (mermaidInst: any, code: string): Promise<string> => {
	try {
		const id = `mermaid-${Math.random().toString(36).slice(2, 9)}`;
		const { svg } = await (mermaidInst || mermaid).render(id, code);
		return svg;
	} catch {
		return `<pre>${code}</pre>`;
	}
};

export const renderVegaVisualization = async (code: string, _lang?: string): Promise<string> => {
	return `<pre class="p-3 rounded bg-gray-100 dark:bg-gray-850 overflow-x-auto">${code}</pre>`;
};

export { marked };
