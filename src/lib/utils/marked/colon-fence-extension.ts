export default function colonFenceExtension(_options?: any) {
	return {
		extensions: [
			{
				name: 'colonFence',
				level: 'block',
				start(src: string) {
					return src.match(/^:::/m)?.index;
				},
				tokenizer(src: string) {
					const match = /^:::([a-zA-Z0-9_-]*)\n([\s\S]*?)\n:::(?:\n|$)/.exec(src);
					if (match) {
						return {
							type: 'colonFence',
							raw: match[0],
							lang: match[1] || '',
							text: match[2] || ''
						};
					}
					return undefined;
				},
				renderer(token: any) {
					return `<div class="colon-fence">${token.text}</div>`;
				}
			}
		]
	};
}
