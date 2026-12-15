import { dev } from '$app/env';

export const WEBUI_NAME = 'Open WebUI';
export const WEBUI_BASE_URL = '';
export const WEBUI_API_BASE_URL = `${WEBUI_BASE_URL}/api/v1`;
export const OLLAMA_API_BASE_URL = `${WEBUI_BASE_URL}/ollama`;
export const OPENAI_API_BASE_URL = `${WEBUI_BASE_URL}/openai`;
export const AUDIO_API_BASE_URL = `${WEBUI_BASE_URL}/api/v1/audio`;
export const IMAGES_API_BASE_URL = `${WEBUI_BASE_URL}/api/v1/images`;
export const TASKS_API_BASE_URL = `${WEBUI_BASE_URL}/api/v1/tasks`;

export const WEBUI_VERSION = typeof APP_VERSION !== 'undefined' ? APP_VERSION : '0.13.0';
export const WEBUI_BUILD_HASH = typeof APP_BUILD_HASH !== 'undefined' ? APP_BUILD_HASH : 'dev-build';

export const PASTED_TEXT_CHARACTER_LIMIT = 1500;
export const DEFAULT_CAPABILITIES = {
	vision: true,
	file_upload: true,
	web_search: true,
	image_generation: true,
	code_interpreter: true,
	citations: true,
	status_updates: true,
	usage: false,
	builtin_tools: true
};

export const APP_DEV = dev;
