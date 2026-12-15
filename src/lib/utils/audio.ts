export class AudioQueue {
	private queue: string[] = [];
	private audio: HTMLAudioElement | null = null;
	private isPlaying = false;
	public onStopped: (() => void) | null = null;

	constructor(audioElement?: HTMLAudioElement | null) {
		this.audio = audioElement || (typeof Audio !== 'undefined' ? new Audio() : null);
	}

	setId(_id: string) {}

	enqueue(url: string) {
		this.queue.push(url);
		if (!this.isPlaying) {
			this.playNext();
		}
	}

	private async playNext() {
		if (!this.audio || this.queue.length === 0) {
			this.isPlaying = false;
			this.onStopped?.();
			return;
		}
		this.isPlaying = true;
		const url = this.queue.shift()!;
		this.audio.src = url;
		this.audio.onended = () => this.playNext();
		this.audio.onerror = () => this.playNext();
		try {
			await this.audio.play();
		} catch {
			this.playNext();
		}
	}

	stop() {
		this.queue = [];
		this.isPlaying = false;
		if (this.audio) {
			this.audio.pause();
			this.audio.currentTime = 0;
		}
		this.onStopped?.();
	}

	destroy() {
		this.stop();
	}
}
