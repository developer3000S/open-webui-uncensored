import { createNewNote } from '$lib/apis/notes';

export const noteTitleToFilename = (title: string): string => {
	return (title || 'untitled').replace(/[^a-zA-Z0-9_-]+/g, '_');
};

export const extractNoteText = (note: any): string => {
	return note?.data?.content?.md || note?.data?.content?.text || '';
};

export const createNoteHandler = async (title: string, md: string, html: string = '') => {
	const token = typeof localStorage !== 'undefined' ? localStorage.token || '' : '';
	return await createNewNote(token, {
		title: title || 'Untitled',
		data: {
			content: {
				md: md || '',
				html: html || ''
			}
		}
	});
};
