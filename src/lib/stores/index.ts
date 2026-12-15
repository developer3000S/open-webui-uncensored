import { writable, type Writable } from 'svelte/store';
import type { Banner } from '$lib/types';
import { APP_NAME } from '$lib/constants/app';

export type Model = {
	id: string;
	name: string;
	object?: string;
	created?: number;
	owned_by?: string;
	ollama?: any;
	openai?: any;
	info?: {
		id?: string;
		name?: string;
		base_model_id?: string | null;
		meta?: {
			profile_image_url?: string;
			description?: string;
			capabilities?: Record<string, any>;
			suggestion_prompts?: any[];
			tags?: any[];
			toolIds?: string[];
			filterIds?: string[];
			actionIds?: string[];
			defaultFeatureIds?: string[];
			builtinTools?: Record<string, boolean>;
			tts?: { voice?: string };
			skillIds?: string[];
			defaultFilterIds?: string[];
			terminalId?: string;
			hidden?: boolean;
			[key: string]: any;
		};
		params?: Record<string, any>;
		is_active?: boolean;
		access_grants?: any[];
	};
	tags?: { name: string }[];
	actions?: any[];
	filters?: any[];
	[key: string]: any;
};

export type SessionUser = {
	id: string;
	email: string;
	name: string;
	role: 'admin' | 'user' | 'pending' | string;
	profile_image_url: string;
	permissions?: Record<string, any>;
	token?: string;
	[key: string]: any;
};

export const WEBUI_NAME = writable(APP_NAME);
export const WEBUI_DEPLOYMENT_ID = writable('');
export const config: Writable<any> = writable(undefined);
export const user: Writable<SessionUser | undefined> = writable(undefined);

export const mobile = writable(false);
export const isLastActiveTab = writable(true);
export const playingNotificationSound = writable(false);

export const theme = writable('system');
export const socket: Writable<any> = writable(null);
export const chatId = writable('');
export const chatTitle = writable('');
export const channelId: Writable<string | null> = writable(null);

export const chats: Writable<any[] | null> = writable(null);
export const pinnedChats: Writable<any[]> = writable([]);
export const tags: Writable<any[]> = writable([]);
export const folders: Writable<any[]> = writable([]);

export const selectedFolder: Writable<any> = writable(null);
export const currentChatPage = writable(1);
export const scrollPaginationEnabled = writable(false);

export const models: Writable<Model[]> = writable([]);
export const prompts: Writable<any[] | null> = writable(null);
export const knowledge: Writable<any[] | null> = writable(null);
export const tools: Writable<any[] | null> = writable(null);
export const functions: Writable<any[] | null> = writable(null);
export const skills: Writable<any[] | null> = writable(null);

export const toolServers: Writable<any[]> = writable([]);
export const terminalServers: Writable<any[]> = writable([]);
export const selectedTerminalId: Writable<string | null> = writable(null);

export const banners: Writable<Banner[]> = writable([]);
export const settings: Writable<Record<string, any>> = writable({});

export const showSidebar = writable(false);
export const showSearch = writable(false);
export const showSettings = writable(false);
export const showShortcuts = writable(false);
export const showArchivedChats = writable(false);
export const showChangelog = writable(false);
export const showControls = writable(false);
export const showEmbeds = writable(false);
export const showOverview = writable(false);
export const showArtifacts = writable(false);
export const showCallOverlay = writable(false);

export const artifactCode = writable('');
export const artifactContents: Writable<any[]> = writable([]);

export const showFileNavPath: Writable<string | null> = writable(null);
export const showFileNavDir: Writable<string | null> = writable(null);

export const temporaryChatEnabled = writable(false);
export const activeUserIds: Writable<string[] | null> = writable(null);
export const channels: Writable<any[]> = writable([]);

export const audioQueue: Writable<any> = writable(null);
export const TTSWorker: Writable<any> = writable(null);
export const pyodideWorker: Writable<any> = writable(null);

export const MODEL_DOWNLOAD_POOL: Writable<Record<string, any>> = writable({});
export const shortCodesToEmojis: Writable<Record<string, string>> = writable({});
export const embed: Writable<any> = writable(null);
export const chatRequestQueues: Writable<Record<string, any[]>> = writable({});
export const desktopEvent: Writable<any> = writable(null);
