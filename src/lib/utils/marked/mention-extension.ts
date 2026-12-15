export function mentionExtension(options: { triggerChar: string } = { triggerChar: '@' }) {
	const trigger = options.triggerChar || '@';
	return {
		name: `mention_${trigger}`,
		level: 'inline',
		start(src: string) {
			return src.indexOf(trigger);
		},
		tokenizer(src: string) {
			const escaped = trigger.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			const match = new RegExp(`^${escaped}([\\w.-]+)`).exec(src);
			if (match) {
				return {
					type: 'mention',
					raw: match[0],
					triggerChar: trigger,
					label: match[1],
					id: match[1]
				};
			}
			return undefined;
		},
		renderer(token: any) {
			return `<span class="mention">${token.raw}</span>`;
		}
	};
}
