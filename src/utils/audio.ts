import { Howl } from 'howler';

class AudioManager {
  private musicHowl: Howl | null = null;
  private isMuted: boolean = false;
  private audioCtx: AudioContext | null = null;
  private musicVolume: number = 0.5;

  constructor() {
    // AudioContext lazily initialized on user interaction
  }

  private initAudioCtx() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  public setMusicUrl(url: string) {
    if (this.musicHowl) {
      this.musicHowl.unload();
      this.musicHowl = null;
    }
    if (!url) return;

    try {
      this.musicHowl = new Howl({
        src: [url],
        loop: true,
        html5: true,
        volume: this.isMuted ? 0 : this.musicVolume,
        onloaderror: () => {
          console.warn('Background music failed to load or CORS blocked, continuing smoothly.');
        }
      });
    } catch (e) {
      console.warn('Howl initialization error:', e);
    }
  }

  public playMusic() {
    this.initAudioCtx();
    if (this.musicHowl && !this.isMuted) {
      if (!this.musicHowl.playing()) {
        this.musicHowl.play();
        this.musicHowl.fade(0, this.musicVolume, 2000);
      }
    }
  }

  public boostMusicVolume() {
    if (this.musicHowl && !this.isMuted) {
      this.musicHowl.fade(this.musicVolume, 0.9, 1000);
    }
  }

  public pauseMusic() {
    if (this.musicHowl) {
      this.musicHowl.pause();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.musicHowl) {
      this.musicHowl.mute(this.isMuted);
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  /* Sound Synthesis Effects via Web Audio API */
  public playClickSFX() {
    if (this.isMuted) return;
    this.initAudioCtx();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, this.audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, this.audioCtx.currentTime + 0.1); // A5

      gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.12);
    } catch {
      // ignore audio glitches
    }
  }

  public playPopSFX() {
    if (this.isMuted) return;
    this.initAudioCtx();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.audioCtx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.08);
    } catch {
      // ignore
    }
  }

  public playMagicChimeSFX() {
    if (this.isMuted) return;
    this.initAudioCtx();
    if (!this.audioCtx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
      notes.forEach((freq, index) => {
        const osc = this.audioCtx!.createOscillator();
        const gain = this.audioCtx!.createGain();

        osc.type = 'sine';
        osc.frequency.value = freq;

        const startTime = this.audioCtx!.currentTime + index * 0.07;
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.12, startTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.8);

        osc.connect(gain);
        gain.connect(this.audioCtx!.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.8);
      });
    } catch {
      // ignore
    }
  }

  public playTypewriterSFX() {
    if (this.isMuted) return;
    this.initAudioCtx();
    if (!this.audioCtx) return;

    try {
      // Soft mechanical tap
      const bufferSize = this.audioCtx.sampleRate * 0.015;
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }

      const whiteNoise = this.audioCtx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1200 + Math.random() * 400;

      const gain = this.audioCtx.createGain();
      gain.gain.value = 0.04;

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      whiteNoise.start();
    } catch {
      // ignore
    }
  }

  public playCelebrationFanfare() {
    if (this.isMuted) return;
    this.initAudioCtx();
    if (!this.audioCtx) return;

    try {
      const arpeggio = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760];
      arpeggio.forEach((freq, idx) => {
        const osc = this.audioCtx!.createOscillator();
        const gain = this.audioCtx!.createGain();

        osc.type = 'triangle';
        osc.frequency.value = freq;

        const startTime = this.audioCtx!.currentTime + idx * 0.06;
        gain.gain.setValueAtTime(0.15, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.2);

        osc.connect(gain);
        gain.connect(this.audioCtx!.destination);

        osc.start(startTime);
        osc.stop(startTime + 1.2);
      });
    } catch {
      // ignore
    }
  }
}

export const audioManager = new AudioManager();
