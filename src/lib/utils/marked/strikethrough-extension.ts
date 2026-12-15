export const disableSingleTilde = {
	tokenizer: {
		del(src: string) {
			const match = /^(~~)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/.exec(src);
			if (match) {
				return {
					type: 'del',
					raw: match[0],
					text: match[2],
					tokens: (this as any).lexer.inlineTokens(match[2])
				};
			}
			return false;
		}
	}
};
