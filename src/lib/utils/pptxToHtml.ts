import JSZip from 'jszip';

export interface PptxImagesResult {
	images: string[];
}

const escapeXmlText = (text: string): string =>
	text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');

export const pptxToImages = async (arrayBuffer: ArrayBuffer): Promise<PptxImagesResult> => {
	const zip = await JSZip.loadAsync(arrayBuffer);
	const slideFiles = Object.keys(zip.files)
		.filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
		.sort((a, b) => {
			const na = parseInt(a.match(/\d+/)?.[0] || '0', 10);
			const nb = parseInt(b.match(/\d+/)?.[0] || '0', 10);
			return na - nb;
		});

	const images: string[] = [];
	for (let i = 0; i < slideFiles.length; i++) {
		const xml = await zip.files[slideFiles[i]].async('text');
		const texts = Array.from(xml.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)).map((m) =>
			m[1].trim()
		);
		const lines = texts.filter(Boolean).slice(0, 14);
		const tspans = lines
			.map(
				(line, idx) =>
					`<text x="64" y="${120 + idx * 36}" font-family="sans-serif" font-size="22" fill="#1f2937">${escapeXmlText(line.slice(0, 80))}</text>`
			)
			.join('');
		const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><rect width="960" height="540" fill="#ffffff" stroke="#e5e7eb"/><text x="64" y="64" font-family="sans-serif" font-size="18" font-weight="bold" fill="#6b7280">Slide ${i + 1}</text>${tspans}</svg>`;
		images.push(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
	}

	return { images };
};
