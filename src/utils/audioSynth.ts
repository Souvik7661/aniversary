class AmbientAudioSynth {
  private audio: HTMLAudioElement | null = null;
  private isPlaying: boolean = false;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private targetVolume: number = 0.20; // Low soothing & romantic volume (20%)
  private fadeInterval: number | null = null;

  constructor() {
    this.initAudio();
  }

  private initAudio() {
    if (typeof window !== 'undefined' && !this.audio) {
      this.audio = new Audio('/music/background.mp3');
      this.audio.loop = true;
      this.audio.volume = this.targetVolume;
    }
  }

  public init() {
    this.initAudio();
  }

  public start() {
    this.initAudio();
    if (!this.audio) return;

    if (this.fadeInterval !== null) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }

    this.audio.volume = 0;
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isPlaying = true;
          this.fadeIn();
        })
        .catch((err) => {
          console.warn("Background audio playback requires user interaction:", err);
          this.isPlaying = false;
        });
    }
  }

  private fadeIn() {
    if (!this.audio) return;
    let currentVol = 0;
    const target = this.targetVolume;
    const step = 0.01;

    this.fadeInterval = window.setInterval(() => {
      if (!this.audio) return;
      currentVol += step;
      if (currentVol >= target) {
        this.audio.volume = target;
        if (this.fadeInterval !== null) {
          clearInterval(this.fadeInterval);
          this.fadeInterval = null;
        }
      } else {
        this.audio.volume = currentVol;
      }
    }, 50);
  }

  public stop() {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    if (this.fadeInterval !== null) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public setVolume(vol: number) {
    this.targetVolume = Math.max(0, Math.min(1, vol));
    if (this.audio) {
      this.audio.volume = this.targetVolume;
    }
  }

  public playTone(freq: number) {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.05, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

      osc.connect(gain);
      if (this.masterGain) gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.9);
    } catch {
      // Ignore audio context errors for SFX
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const audioSynth = new AmbientAudioSynth();
