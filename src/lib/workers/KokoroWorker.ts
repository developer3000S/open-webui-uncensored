export class KokoroWorker {
	private voice: string;
	constructor(voice: string = 'af_heart') {
		this.voice = voice;
	}
	async init() {}
	async generate(_text: string) {
		return null;
	}
	terminate() {}
}
