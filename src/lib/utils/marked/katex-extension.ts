export default function markedKatexExtension(_options?: any) {
	return {
		extensions: [
			{
				name: 'blockKatex',
				level: 'block',
				start(src: string) {
					return src.indexOf('$$');
				},
				tokenizer(src: string) {
					const match = /^\$\$([\s\S]+?)\$\$/.exec(src);
					if (match) {
						return {
							type: 'blockKatex',
							raw: match[0],
							text: match[1].trim(),
							displayMode: true
						};
					}
					return undefined;
				},
				renderer(token: any) {
					return `<div class="katex-block">${token.text}</div>`;
				}
			},
			{
				name: 'inlineKatex',
				level: 'inline',
				start(src: string) {
					return src.indexOf('$');
				},
				tokenizer(src: string) {
					const match = /^\$([^$\n]+?)\$/.exec(src);
					if (match) {
						return {
							type: 'inlineKatex',
							raw: match[0],
							text: match[1].trim(),
							displayMode: false
						};
					}
					return undefined;
				},
				renderer(token: any) {
					return `<span class="katex-inline">${token.text}</span>`;
				}
			}
		]
	};
}
