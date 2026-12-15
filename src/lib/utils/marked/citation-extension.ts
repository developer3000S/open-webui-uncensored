export default function citationExtension() {
	return {
		extensions: [
			{
				name: 'citation',
				level: 'inline',
				start(src: string) {
					return src.indexOf('[');
				},
				tokenizer(src: string) {
					const match = /^\[(\d+)\]/.exec(src);
					if (match) {
						return {
							type: 'citation',
							raw: match[0],
							ids: [Number(match[1])]
						};
					}
					return undefined;
				},
				renderer(token: any) {
					return `<sup>[${(token.ids || []).join(',')}]</sup>`;
				}
			}
		]
	};
}
