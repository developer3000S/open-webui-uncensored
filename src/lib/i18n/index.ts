import i18next, { type i18n } from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { writable } from 'svelte/store';

const LANGUAGES = [
	{ code: 'en-US', title: 'English (US)' },
	{ code: 'en-GB', title: 'English (UK)' },
	{ code: 'ru-RU', title: 'Русский (Russian)' },
	{ code: 'zh-CN', title: '简体中文 (Simplified Chinese)' },
	{ code: 'de-DE', title: 'Deutsch (German)' },
	{ code: 'fr-FR', title: 'Français (French)' },
	{ code: 'es-ES', title: 'Español (Spanish)' },
	{ code: 'ja-JP', title: '日本語 (Japanese)' },
	{ code: 'ko-KR', title: '한국어 (Korean)' }
];

export const initI18n = (defaultLocale?: string) => {
	const detectionOrder = defaultLocale
		? ['querystring', 'localStorage']
		: ['querystring', 'localStorage', 'navigator'];

	if (!i18next.isInitialized) {
		i18next.use(LanguageDetector).init({
			fallbackLng: defaultLocale || 'en-US',
			debug: false,
			nsSeparator: false,
			keySeparator: false,
			returnEmptyString: false,
			resources: {
				'en-US': { translation: {} }
			},
			detection: {
				order: detectionOrder,
				caches: ['localStorage']
			}
		});
	}
};

initI18n();

export const i18nStore = writable<i18n>(i18next);

export const getLanguages = async () => LANGUAGES;

export const changeLanguage = async (lang: string) => {
	await i18next.changeLanguage(lang);
	i18nStore.set(i18next);
};

export default i18nStore;
