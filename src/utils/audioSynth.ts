// Web Audio API procedural music synthesizer to generate backing beats.
// Highly optimized, clean, with automatic node recycling.

export class ProceduralVibeSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private intervalId: any = null;
  private bpm: number = 105;
  private beatStep: number = 0;

  constructor() {}

  public start(style: string = "lofi") {
    if (this.isPlaying) return;

    // Initialize AudioContext lazily on user gesture
    const AudioCtxClass = (window.AudioContext || (window as any).webkitAudioContext);
    if (!AudioCtxClass) {
      console.warn("AudioContext not supported in this browser");
      return;
    }

    this.ctx = new AudioCtxClass();
    this.isPlaying = true;
    this.beatStep = 0;

    // Interpret style for BPM
    if (style.toLowerCase().includes("house") || style.toLowerCase().includes("tropical")) {
      this.bpm = 118;
    } else {
      this.bpm = 100; // soft and chilling
    }

    const stepTime = 60 / this.bpm / 2; // eighth notes

    // Beat loop
    this.intervalId = setInterval(() => {
      if (!this.ctx || this.ctx.state === "suspended") {
        this.ctx?.resume();
      }
      this.tick();
    }, stepTime * 1000);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }

  private tick() {
    if (!this.ctx) return;
    const time = this.ctx.currentTime;

    // Four-on-the-floor kick drum
    if (this.beatStep % 4 === 0) {
      this.playKick(time);
    }

    // High Hat on off-beats
    if (this.beatStep % 4 === 2) {
      this.playHihat(time);
    }

    // Melodic synth chord pluck on regular intervals
    if (this.beatStep % 8 === 0) {
      this.playPluck(time, 196.002); // G3
    } else if (this.beatStep % 8 === 4) {
      this.playPluck(time, 246.942); // B3
    } else if (this.beatStep % 8 === 2) {
      this.playPluck(time, 220.000); // A3
    } else if (this.beatStep % 8 === 6) {
      this.playPluck(time, 293.665); // D4
    }

    this.beatStep = (this.beatStep + 1) % 16;
  }

  private playKick(time: number) {
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    // Deep heavy punch
    osc.frequency.setValueAtTime(150, time);
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.15);

    gain.gain.setValueAtTime(0.7, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);

    osc.start(time);
    osc.stop(time + 0.25);
  }

  private playHihat(time: number) {
    if (!this.ctx) return;

    // hi-hat using high-pass filtered white noise
    const bufferSize = this.ctx.sampleRate * 0.05; // Short burst
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(8000, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(time);
    noise.stop(time + 0.05);
  }

  private playPluck(time: number, freq: number) {
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Soft warm triangle/sine synth shape
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

    osc.start(time);
    osc.stop(time + 0.4);
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}
export const synth = new ProceduralVibeSynthesizer();
