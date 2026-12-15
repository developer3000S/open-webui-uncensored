import { randomUUID } from 'node:crypto';
import os from 'node:os';

type SessionSubscriber = (eventName: string, payload: any) => void;

const sessionSubscribers = new Map<string, Set<SessionSubscriber>>();

export function subscribeSession(sessionId: string, fn: SessionSubscriber) {
	if (!sessionSubscribers.has(sessionId)) {
		sessionSubscribers.set(sessionId, new Set());
	}
	sessionSubscribers.get(sessionId)!.add(fn);
	return () => {
		sessionSubscribers.get(sessionId)?.delete(fn);
	};
}

export function emitToSession(sessionId: string | undefined, eventName: string, payload: any) {
	if (sessionId && sessionSubscribers.has(sessionId)) {
		for (const fn of sessionSubscribers.get(sessionId)!) {
			try {
				fn(eventName, payload);
			} catch {
				// ignore
			}
		}
		return;
	}
	for (const set of sessionSubscribers.values()) {
		for (const fn of set) {
			try {
				fn(eventName, payload);
			} catch {
				// ignore
			}
		}
	}
}

const nowSec = () => Math.floor(Date.now() / 1000);

const defaultUser = {
	id: 'user-admin-1',
	name: 'Admin',
	email: 'admin@localhost',
	role: 'admin',
	profile_image_url: '/static/user.png',
	token: 'local-admin-token',
	token_type: 'Bearer',
	permissions: {
		workspace: { models: true, knowledge: true, prompts: true, tools: true, skills: true },
		sharing: { models: true, public_models: true, knowledge: true, public_knowledge: true, prompts: true, public_prompts: true, tools: true, public_tools: true, notes: true, public_notes: true, public_chats: true },
		chat: { controls: true, valves: true, system_prompt: true, params: true, file_upload: true, delete: true, delete_message: true, continue_response: true, regenerate_response: true, rate_response: true, edit: true, share: true, export: true, stt: true, tts: true, call: true, multiple_models: true, temporary: true },
		features: { direct_tool_servers: true, web_search: true, image_generation: true, code_interpreter: true, notes: true, channels: true, folders: true, api_keys: true, memories: true }
	},
	settings: {
		ui: {
			version: '0.13.0',
			showChangelog: false,
			theme: 'dark',
			models: ['open-webui-local']
		}
	}
};

const state = {
	users: [defaultUser] as any[],
	groups: [] as any[],
	chats: [] as any[],
	folders: [] as any[],
	notes: [] as any[],
	channels: [
		{ id: 'general', name: 'general', type: 'public', description: 'General channel', created_at: nowSec(), updated_at: nowSec(), data: {} }
	] as any[],
	channelMessages: {} as Record<string, any[]>,
	calendars: [
		{ id: 'default', name: 'Personal', color: '#3b82f6', is_default: true }
	] as any[],
	calendarEvents: [] as any[],
	automations: [] as any[],
	prompts: [] as any[],
	knowledge: [] as any[],
	tools: [] as any[],
	functions: [] as any[],
	skills: [] as any[],
	files: [] as any[],
	memories: [] as any[],
	notifications: [] as any[],
	feedbacks: [] as any[],
	banners: [] as any[],
	models: [
		{
			id: 'open-webui-local',
			name: 'Open WebUI Local',
			owned_by: 'openai',
			object: 'model',
			created: nowSec(),
			is_active: true,
			info: {
				id: 'open-webui-local',
				name: 'Open WebUI Local',
				is_active: true,
				meta: {
					profile_image_url: '/static/favicon.png',
					description: 'Built-in assistant model (connects to OPENAI_API_KEY / OLLAMA_BASE_URL when configured).',
					capabilities: {
						vision: true,
						file_upload: true,
						web_search: true,
						code_interpreter: true,
						citations: true,
						status_updates: true
					}
				},
				params: {}
			}
		}
	] as any[],
	config: {
		status: true,
		name: 'Open WebUI',
		version: '0.13.0',
		default_locale: 'en-US',
		oauth: { providers: {} },
		features: {
			auth: true,
			auth_trusted_header: false,
			enable_signup: true,
			enable_login_form: true,
			enable_api_key: true,
			enable_websocket: true,
			enable_version_update_check: false,
			enable_direct_connections: false,
			enable_channels: true,
			enable_notes: true,
			enable_web_search: true,
			enable_code_execution: true,
			enable_code_interpreter: true,
			enable_image_generation: true,
			enable_community_sharing: true,
			enable_message_rating: true,
			enable_user_webhooks: true,
			enable_admin_export: true,
			enable_admin_chat_access: true,
			enable_memories: true
		},
		default_models: 'open-webui-local',
		default_prompt_suggestions: [
			{ title: ['Help me study', 'vocabulary for a college entrance exam'], content: 'Help me study vocabulary for a college entrance exam' },
			{ title: ['Give me ideas', 'for what to do with my kids\' art'], content: 'Give me ideas for what to do with my kids\' art' },
			{ title: ['Show me a code snippet', 'of a website\'s sticky header'], content: 'Show me a code snippet of a website\'s sticky header' },
			{ title: ['Explain options trading', 'if I\'m familiar with buying and selling stocks'], content: 'Explain options trading if I\'m familiar with buying and selling stocks' }
		],
		ui: {
			pending_user_overlay_title: '',
			pending_user_overlay_content: ''
		}
	} as any,
	coderProjects: [] as any[],
	coderTasks: [] as any[]
};

function json(data: any, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

async function readBody(request: Request): Promise<any> {
	const ct = request.headers.get('content-type') || '';
	if (ct.includes('application/json')) {
		try {
			return await request.json();
		} catch {
			return {};
		}
	}
	if (ct.includes('multipart/form-data')) {
		try {
			return await request.formData();
		} catch {
			return null;
		}
	}
	return {};
}

async function generateCompletionText(messages: any[], modelId: string): Promise<string> {
	const openaiKey = process.env.OPENAI_API_KEY;
	const openaiBase = (process.env.OPENAI_API_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
	const ollamaBase = process.env.OLLAMA_BASE_URL?.replace(/\/$/, '');

	if (openaiKey) {
		try {
			const res = await fetch(`${openaiBase}/chat/completions`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${openaiKey}`
				},
				body: JSON.stringify({
					model: modelId === 'open-webui-local' ? 'gpt-4o-mini' : modelId,
					messages: messages.map((m) => ({ role: m.role || 'user', content: m.content || '' }))
				})
			});
			if (res.ok) {
				const data = await res.json();
				const text = data?.choices?.[0]?.message?.content;
				if (text) return text;
			}
		} catch {
			// fallback below
		}
	}

	if (ollamaBase) {
		try {
			const res = await fetch(`${ollamaBase}/api/chat`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					model: modelId === 'open-webui-local' ? 'llama3.2' : modelId,
					messages: messages.map((m) => ({ role: m.role || 'user', content: m.content || '' })),
					stream: false
				})
			});
			if (res.ok) {
				const data = await res.json();
				if (data?.message?.content) return data.message.content;
			}
		} catch {
			// fallback below
		}
	}

	const lastUser = [...messages].reverse().find((m) => m.role === 'user');
	const promptText = typeof lastUser?.content === 'string'
		? lastUser.content
		: Array.isArray(lastUser?.content)
			? lastUser.content.map((p: any) => p.text || '').join(' ')
			: '';

	return `You asked:\n\n> ${promptText || '(empty prompt)'}\n\nOpen WebUI is running in local Node.js compatibility mode. To connect a live LLM provider, configure \`OPENAI_API_KEY\` or \`OLLAMA_BASE_URL\` in your environment variables.`;
}

export async function handleApiRequest(request: Request, url: URL): Promise<Response> {
	const method = request.method.toUpperCase();
	const path = url.pathname;

	// SSE Event Stream for $socket shim
	if (path === '/api/v1/events/stream') {
		const sessionId = url.searchParams.get('session_id') || 'default';
		const encoder = new TextEncoder();
		let cleanup: (() => void) | null = null;
		const stream = new ReadableStream({
			start(controller) {
				const send = (eventName: string, payload: any) => {
					controller.enqueue(encoder.encode(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`));
				};
				cleanup = subscribeSession(sessionId, send);
				send('connected', { session_id: sessionId });
			},
			cancel() {
				cleanup?.();
			}
		});
		return new Response(stream, {
			headers: {
				'Content-Type': 'text/event-stream',
				'Cache-Control': 'no-cache',
				Connection: 'keep-alive'
			}
		});
	}

	// Core config & version
	if (path === '/api/config') {
		return json(state.config);
	}
	if (path === '/api/version') {
		return json({ version: state.config.version });
	}
	if (path === '/api/version/updates') {
		return json({ current: state.config.version, latest: state.config.version });
	}
	if (path === '/api/changelog') {
		return json({});
	}

	// Telemetry
	if (path === '/api/v1/telemetry' || path === '/api/v1/telemetry/') {
		const totalMem = os.totalmem();
		const freeMem = os.freemem();
		return json({
			cpu_usage: Math.round(os.loadavg()[0] * 10),
			ram_used_gb: +((totalMem - freeMem) / 1024 ** 3).toFixed(2),
			ram_total_gb: +(totalMem / 1024 ** 3).toFixed(2)
		});
	}

	// Auth
	if (path === '/api/v1/auths/' || path === '/api/v1/auths') {
		return json(defaultUser);
	}
	if (path === '/api/v1/auths/signin') {
		const body = await readBody(request);
		return json({ ...defaultUser, email: body?.email || defaultUser.email });
	}
	if (path === '/api/v1/auths/signup') {
		const body = await readBody(request);
		return json({ ...defaultUser, name: body?.name || defaultUser.name, email: body?.email || defaultUser.email });
	}
	if (path === '/api/v1/auths/signout') {
		return json({ status: true });
	}
	if (path === '/api/v1/auths/admin/details') {
		return json({ name: defaultUser.name, email: defaultUser.email });
	}
	if (path === '/api/v1/auths/admin/config') {
		if (method === 'POST') {
			const body = await readBody(request);
			Object.assign(state.config.features, body || {});
		}
		return json({
			SHOW_ADMIN_DETAILS: true,
			WEBUI_URL: 'http://localhost:3000',
			ENABLE_SIGNUP: true,
			DEFAULT_USER_ROLE: 'user',
			JWT_EXPIRES_IN: '-1'
		});
	}

	// Users
	if (path === '/api/v1/users/user/settings') {
		if (method === 'POST') {
			const body = await readBody(request);
			defaultUser.settings = body || defaultUser.settings;
		}
		return json(defaultUser.settings);
	}
	if (path === '/api/v1/users/user/info') {
		if (method === 'POST') {
			const body = await readBody(request);
			Object.assign(defaultUser, body || {});
		}
		return json(defaultUser);
	}
	if (path === '/api/v1/users/default/permissions') {
		if (method === 'POST') {
			const body = await readBody(request);
			Object.assign(defaultUser.permissions, body || {});
		}
		return json(defaultUser.permissions);
	}
	if (path === '/api/v1/users/' || path === '/api/v1/users' || path === '/api/v1/users/all') {
		return json({ users: state.users, total: state.users.length });
	}
	if (path.startsWith('/api/v1/users/')) {
		return json(defaultUser);
	}

	// Groups
	if (path.startsWith('/api/v1/groups')) {
		if (method === 'POST' && path.endsWith('/create')) {
			const body = await readBody(request);
			const g = { id: randomUUID(), ...body, user_ids: [], created_at: nowSec(), updated_at: nowSec() };
			state.groups.push(g);
			return json(g);
		}
		return json(state.groups);
	}

	// Models
	if (path === '/api/models' || path === '/api/models/base') {
		return json({ data: state.models });
	}
	if (path === '/api/v1/models/' || path === '/api/v1/models' || path === '/api/v1/models/list') {
		return json({ items: state.models.map((m) => m.info || m), total: state.models.length });
	}
	if (path === '/api/v1/models/create') {
		const body = await readBody(request);
		const id = body.id || randomUUID();
		const m = { id, name: body.name || id, owned_by: 'openai', object: 'model', created: nowSec(), is_active: true, info: { ...body, id } };
		state.models.push(m);
		return json(m);
	}
	if (path.startsWith('/api/v1/models/model')) {
		if (path.endsWith('/update') && method === 'POST') {
			const body = await readBody(request);
			const idx = state.models.findIndex((m) => m.id === body.id);
			if (idx >= 0) {
				state.models[idx] = { ...state.models[idx], name: body.name || state.models[idx].name, info: body };
				return json(state.models[idx]);
			}
			return json(body);
		}
		if (path.endsWith('/delete')) {
			const id = url.searchParams.get('id');
			state.models = state.models.filter((m) => m.id !== id);
			return json(true);
		}
		const id = url.searchParams.get('id');
		return json(state.models.find((m) => m.id === id)?.info || state.models[0]?.info || null);
	}
	if (path === '/api/v1/models/tags') {
		return json([]);
	}

	// Configs & Banners
	if (path === '/api/v1/configs/banners') {
		if (method === 'POST') {
			const body = await readBody(request);
			state.banners = body?.banners || [];
		}
		return json(state.banners);
	}
	if (path === '/api/v1/configs/models' || path === '/api/v1/configs/models/defaults') {
		return json({ DEFAULT_MODELS: state.config.default_models, MODEL_ORDER_LIST: [] });
	}
	if (path === '/api/v1/configs/connections') {
		return json({ ENABLE_DIRECT_CONNECTIONS: false, ENABLE_BASE_MODELS_CACHE: false });
	}
	if (path === '/api/v1/configs/tool_servers') {
		return json({ TOOL_SERVER_CONNECTIONS: [] });
	}
	if (path === '/api/v1/configs/terminal_servers') {
		return json({ TERMINAL_SERVER_CONNECTIONS: [] });
	}
	if (path === '/api/v1/configs/suggestions') {
		return json({ suggestions: state.config.default_prompt_suggestions });
	}
	if (path.startsWith('/api/v1/configs')) {
		return json({});
	}

	// Chats
	if (path === '/api/v1/chats/new') {
		const body = await readBody(request);
		const id = randomUUID();
		const chat = {
			id,
			user_id: defaultUser.id,
			title: body?.chat?.title || 'New Chat',
			chat: body?.chat || { title: 'New Chat', history: { messages: {}, currentId: null }, messages: [] },
			folder_id: body?.folder_id || null,
			archived: false,
			pinned: false,
			share_id: null,
			meta: { tags: [] },
			created_at: nowSec(),
			updated_at: nowSec()
		};
		state.chats.unshift(chat);
		return json(chat);
	}
	if (path === '/api/v1/chats/' || path === '/api/v1/chats') {
		if (method === 'DELETE') {
			state.chats = [];
			return json(true);
		}
		return json(
			state.chats
				.filter((c) => !c.archived)
				.map((c) => ({ id: c.id, title: c.title, updated_at: c.updated_at, created_at: c.created_at, pinned: c.pinned, folder_id: c.folder_id }))
		);
	}
	if (path === '/api/v1/chats/all' || path === '/api/v1/chats/all/db') {
		return json(state.chats);
	}
	if (path === '/api/v1/chats/pinned') {
		return json(state.chats.filter((c) => c.pinned && !c.archived));
	}
	if (path === '/api/v1/chats/archived') {
		return json(state.chats.filter((c) => c.archived));
	}
	if (path === '/api/v1/chats/archived/count') {
		return json({ count: state.chats.filter((c) => c.archived).length });
	}
	if (path === '/api/v1/chats/shared') {
		return json(state.chats.filter((c) => Boolean(c.share_id)));
	}
	if (path === '/api/v1/chats/all/tags') {
		return json([]);
	}
	if (path === '/api/v1/chats/search') {
		const q = (url.searchParams.get('text') || '').toLowerCase();
		return json(state.chats.filter((c) => (c.title || '').toLowerCase().includes(q)));
	}
	if (path === '/api/v1/chats/config') {
		return json({});
	}
	if (path.startsWith('/api/v1/chats/share/')) {
		const sid = path.split('/').pop();
		const found = state.chats.find((c) => c.share_id === sid || c.id === sid);
		return found ? json(found) : json({ detail: 'Not found' }, 404);
	}
	if (path.startsWith('/api/v1/chats/folder/')) {
		const parts = path.split('/');
		const fid = parts[5];
		return json(state.chats.filter((c) => c.folder_id === fid && !c.archived));
	}
	if (path.startsWith('/api/v1/chats/')) {
		const parts = path.replace('/api/v1/chats/', '').split('/');
		const cid = parts[0];
		const sub = parts[1];
		const chat = state.chats.find((c) => c.id === cid);
		if (!chat) return json({ detail: 'Chat not found' }, 404);

		if (sub === 'pinned') return json(Boolean(chat.pinned));
		if (sub === 'pin' && method === 'POST') {
			chat.pinned = !chat.pinned;
			return json(chat);
		}
		if (sub === 'archive' && method === 'POST') {
			chat.archived = !chat.archived;
			return json(chat);
		}
		if (sub === 'folder' && method === 'POST') {
			const body = await readBody(request);
			chat.folder_id = body?.folder_id ?? null;
			return json(chat);
		}
		if (sub === 'share') {
			if (method === 'POST') {
				chat.share_id = chat.share_id || randomUUID();
				return json(chat);
			}
			if (method === 'DELETE') {
				chat.share_id = null;
				return json(true);
			}
		}
		if (sub === 'clone' && method === 'POST') {
			const clone = { ...structuredClone(chat), id: randomUUID(), share_id: null, created_at: nowSec(), updated_at: nowSec() };
			state.chats.unshift(clone);
			return json(clone);
		}
		if (sub === 'tags') {
			if (method === 'POST') {
				const body = await readBody(request);
				if (body?.name && !chat.meta.tags.includes(body.name)) chat.meta.tags.push(body.name);
			}
			return json(chat.meta.tags.map((name: string) => ({ name })));
		}
		if (!sub) {
			if (method === 'POST') {
				const body = await readBody(request);
				if (body?.chat) {
					chat.chat = { ...chat.chat, ...body.chat };
					if (body.chat.title) chat.title = body.chat.title;
				}
				chat.updated_at = nowSec();
				return json(chat);
			}
			if (method === 'DELETE') {
				state.chats = state.chats.filter((c) => c.id !== cid);
				return json(true);
			}
			return json(chat);
		}
	}

	// Chat Completions + Background Tasks
	if (path === '/api/chat/completions') {
		const body = await readBody(request);
		const modelId = body?.model || 'open-webui-local';
		const sessionId = body?.session_id;
		let chatId = body?.chat_id;
		const messageId = body?.id || randomUUID();
		const userMessage = body?.user_message;

		let chat = chatId ? state.chats.find((c) => c.id === chatId) : null;
		if (!chat && chatId && !String(chatId).startsWith('local:')) {
			chat = {
				id: chatId,
				user_id: defaultUser.id,
				title: (userMessage?.content || 'New Chat').slice(0, 48),
				chat: { title: 'New Chat', history: { messages: {}, currentId: null }, messages: [] },
				folder_id: body?.folder_id || null,
				archived: false,
				pinned: false,
				share_id: null,
				meta: { tags: [] },
				created_at: nowSec(),
				updated_at: nowSec()
			};
			state.chats.unshift(chat);
		}

		const inputMessages = body?.messages || (userMessage ? [{ role: 'user', content: userMessage.content }] : []);
		if (chat?.chat?.history?.messages) {
			// Gather conversation history if available
			const histMsgs = Object.values<any>(chat.chat.history.messages).map((m) => ({ role: m.role, content: m.content }));
			if (histMsgs.length > 0 && inputMessages.length <= 1) {
				inputMessages.splice(0, inputMessages.length, ...histMsgs);
			}
		}

		// Run completion asynchronously and emit via SSE $socket stream
		const taskId = randomUUID();
		queueMicrotask(async () => {
			const reply = await generateCompletionText(inputMessages, modelId);
			const words = reply.split(/(\s+)/);
			let accumulated = '';
			for (let i = 0; i < words.length; i += 3) {
				const chunk = words.slice(i, i + 3).join('');
				accumulated += chunk;
				emitToSession(sessionId, 'events', {
					chat_id: chatId,
					message_id: messageId,
					data: {
						type: 'chat:completion',
						data: {
							id: messageId,
							done: false,
							choices: [{ delta: { content: chunk }, index: 0 }]
						}
					}
				});
				await new Promise((r) => setTimeout(r, 15));
			}

			emitToSession(sessionId, 'events', {
				chat_id: chatId,
				message_id: messageId,
				data: {
					type: 'chat:completion',
					data: {
						id: messageId,
						done: true,
						choices: [{ delta: {}, finish_reason: 'stop', index: 0 }]
					}
				}
			});

			if (chat && chat.chat?.history?.messages) {
				if (chat.chat.history.messages[messageId]) {
					chat.chat.history.messages[messageId].content = accumulated;
					chat.chat.history.messages[messageId].done = true;
				}
				chat.updated_at = nowSec();
			}

			if (body?.background_tasks?.title_generation && chat) {
				const titleText = (userMessage?.content || 'New Chat').slice(0, 42) || 'New Chat';
				chat.title = titleText;
				chat.chat.title = titleText;
				emitToSession(sessionId, 'events', {
					chat_id: chatId,
					message_id: messageId,
					data: { type: 'chat:title', data: titleText }
				});
			}
		});

		return json({ status: true, task_id: taskId, chat_id: chatId });
	}

	if (path === '/api/chat/completed') {
		return json({ status: true });
	}
	if (path.startsWith('/api/v1/tasks/')) {
		if (path.endsWith('/title/completions')) {
			const body = await readBody(request);
			const content = body?.messages?.[0]?.content || 'New Chat';
			return json({ title: String(content).slice(0, 42) });
		}
		return json({ task_ids: [] });
	}

	// Folders
	if (path === '/api/v1/folders/' || path === '/api/v1/folders') {
		if (method === 'POST') {
			const body = await readBody(request);
			const f = { id: randomUUID(), name: body?.name || 'New Folder', parent_id: body?.parent_id || null, is_expanded: true, data: body?.data || {}, meta: {}, created_at: nowSec(), updated_at: nowSec() };
			state.folders.push(f);
			return json(f);
		}
		return json(state.folders);
	}
	if (path.startsWith('/api/v1/folders/')) {
		const parts = path.replace('/api/v1/folders/', '').split('/');
		const fid = parts[0];
		const folder = state.folders.find((f) => f.id === fid);
		if (method === 'DELETE') {
			state.folders = state.folders.filter((f) => f.id !== fid);
			return json(true);
		}
		if (method === 'POST' && folder) {
			const body = await readBody(request);
			Object.assign(folder, body || {});
			folder.updated_at = nowSec();
			return json(folder);
		}
		return json(folder || null);
	}

	// Notes
	if (path === '/api/v1/notes/' || path === '/api/v1/notes' || path === '/api/v1/notes/list') {
		return json(state.notes);
	}
	if (path === '/api/v1/notes/create') {
		const body = await readBody(request);
		const note = { id: randomUUID(), title: body?.title || 'Untitled Note', data: body?.data || { content: { md: '', html: '', json: null } }, meta: body?.meta || {}, access_grants: [], is_pinned: false, created_at: nowSec() * 1e9, updated_at: nowSec() * 1e9, user: defaultUser };
		state.notes.unshift(note);
		return json(note);
	}
	if (path.startsWith('/api/v1/notes/')) {
		const parts = path.replace('/api/v1/notes/', '').split('/');
		const nid = parts[0];
		const note = state.notes.find((n) => n.id === nid);
		if (method === 'DELETE') {
			state.notes = state.notes.filter((n) => n.id !== nid);
			return json(true);
		}
		if (method === 'POST' && note) {
			const body = await readBody(request);
			Object.assign(note, body || {});
			note.updated_at = nowSec() * 1e9;
			return json(note);
		}
		return json(note || null);
	}

	// Calendar
	if (path === '/api/v1/calendar/calendars' || path === '/api/v1/calendar/calendars/') {
		if (method === 'POST') {
			const body = await readBody(request);
			const c = { id: randomUUID(), name: body?.name || 'Calendar', color: body?.color || '#3b82f6' };
			state.calendars.push(c);
			return json(c);
		}
		return json(state.calendars);
	}
	if (path.startsWith('/api/v1/calendar/events')) {
		if (method === 'POST') {
			const body = await readBody(request);
			const ev = { id: randomUUID(), ...body };
			state.calendarEvents.push(ev);
			return json(ev);
		}
		if (method === 'DELETE') {
			const eid = path.split('/').pop();
			state.calendarEvents = state.calendarEvents.filter((e) => e.id !== eid);
			return json(true);
		}
		return json(state.calendarEvents);
	}

	// Channels
	if (path === '/api/v1/channels/' || path === '/api/v1/channels') {
		return json(state.channels);
	}
	if (path === '/api/v1/channels/create') {
		const body = await readBody(request);
		const ch = { id: randomUUID(), name: body?.name || 'channel', type: body?.type || 'public', description: body?.description || '', created_at: nowSec(), updated_at: nowSec(), data: {} };
		state.channels.push(ch);
		return json(ch);
	}
	if (path.startsWith('/api/v1/channels/')) {
		const parts = path.replace('/api/v1/channels/', '').split('/');
		const chId = parts[0];
		const ch = state.channels.find((c) => c.id === chId);
		if (parts[1] === 'messages') {
			if (!state.channelMessages[chId]) state.channelMessages[chId] = [];
			if (parts[2] === 'post' && method === 'POST') {
				const body = await readBody(request);
				const msg = { id: randomUUID(), channel_id: chId, user_id: defaultUser.id, user: defaultUser, content: body?.content || '', created_at: nowSec() * 1e9, updated_at: nowSec() * 1e9, data: body?.data || {} };
				state.channelMessages[chId].push(msg);
				return json(msg);
			}
			return json(state.channelMessages[chId]);
		}
		return json(ch || state.channels[0]);
	}

	// Automations, Knowledge, Prompts, Tools, Functions, Skills, Files, Memories, Notifications, Analytics, Evaluations, Coder
	if (path.startsWith('/api/v1/automations')) {
		if (method === 'POST' && !path.includes('/')) {
			const body = await readBody(request);
			const item = { id: randomUUID(), ...body, created_at: nowSec(), updated_at: nowSec() };
			state.automations.push(item);
			return json(item);
		}
		return json(state.automations);
	}
	if (path.startsWith('/api/v1/knowledge')) {
		if (path.endsWith('/create') && method === 'POST') {
			const body = await readBody(request);
			const item = { id: randomUUID(), ...body, files: [], created_at: nowSec(), updated_at: nowSec(), user: defaultUser };
			state.knowledge.push(item);
			return json(item);
		}
		if (path.endsWith('/list') || path === '/api/v1/knowledge/' || path === '/api/v1/knowledge') {
			return json({ items: state.knowledge, total: state.knowledge.length });
		}
		return json(state.knowledge[0] || {});
	}
	if (path.startsWith('/api/v1/prompts')) {
		if (path.endsWith('/create') && method === 'POST') {
			const body = await readBody(request);
			const item = { id: randomUUID(), ...body, timestamp: nowSec(), user: defaultUser };
			state.prompts.push(item);
			return json(item);
		}
		return json(path.endsWith('/list') ? { items: state.prompts, total: state.prompts.length } : state.prompts);
	}
	if (path.startsWith('/api/v1/tools')) {
		if (path.endsWith('/create') && method === 'POST') {
			const body = await readBody(request);
			const item = { id: body?.id || randomUUID(), ...body, timestamp: nowSec(), user: defaultUser };
			state.tools.push(item);
			return json(item);
		}
		return json(state.tools);
	}
	if (path.startsWith('/api/v1/functions')) {
		if (path.endsWith('/create') && method === 'POST') {
			const body = await readBody(request);
			const item = { id: body?.id || randomUUID(), ...body, is_active: true, is_global: false, created_at: nowSec(), updated_at: nowSec(), user: defaultUser };
			state.functions.push(item);
			return json(item);
		}
		return json(state.functions);
	}
	if (path.startsWith('/api/v1/skills')) {
		if (path.endsWith('/create') && method === 'POST') {
			const body = await readBody(request);
			const item = { id: body?.id || randomUUID(), ...body, is_active: true, created_at: nowSec(), updated_at: nowSec(), user: defaultUser };
			state.skills.push(item);
			return json(item);
		}
		return json(path.endsWith('/list') ? { items: state.skills, total: state.skills.length } : state.skills);
	}
	if (path.startsWith('/api/v1/files')) {
		if (method === 'POST') {
			const fileObj = { id: randomUUID(), filename: 'uploaded-file.txt', meta: { name: 'uploaded-file.txt', size: 0 }, created_at: nowSec() };
			state.files.push(fileObj);
			return json(fileObj);
		}
		return json(state.files);
	}
	if (path.startsWith('/api/v1/memories')) {
		return json(state.memories);
	}
	if (path.startsWith('/api/v1/notifications')) {
		if (path.endsWith('/unread-count')) return json({ count: 0 });
		return json({ notifications: state.notifications, total: 0 });
	}
	if (path.startsWith('/api/v1/evaluations')) {
		if (path.includes('/leaderboard')) return json({ entries: [] });
		return json({ items: state.feedbacks, total: 0 });
	}
	if (path.startsWith('/api/v1/analytics')) {
		if (path.endsWith('/summary')) return json({ total_messages: 0, total_chats: state.chats.length, total_users: state.users.length, total_tokens: 0 });
		return json([]);
	}
	if (path.startsWith('/api/v1/coder')) {
		if (path.includes('/projects')) return json(state.coderProjects);
		if (path.includes('/tasks')) return json(state.coderTasks);
		return json({ items: [] });
	}
	if (path.startsWith('/api/v1/audio/models')) {
		return json({ models: [] });
	}
	if (path.startsWith('/api/v1/audio/voices')) {
		return json({ voices: [] });
	}
	if (path.startsWith('/api/v1/images')) {
		return json([]);
	}
	if (path.startsWith('/ollama') || path.startsWith('/openai')) {
		if (path.endsWith('/config')) return json({ ENABLE_OPENAI_API: true, ENABLE_OLLAMA_API: false, OPENAI_API_BASE_URLS: [], OPENAI_API_KEYS: [], OLLAMA_BASE_URLS: [] });
		return json({ data: [], models: [] });
	}

	return json({ status: true });
}
