// Subtle, copyright-free generative ambient instrumental audio using Web Audio API.
// Intended strictly for Slide 1 (Opening) and Slide 15 (Closing) at quiet background levels.

class AmbientAudioPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private intervalId: number | null = null;
  private activeNodes: AudioNode[] = [];

  private readonly chords: number[][] = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0],  // G6
  ];

  private chordIndex = 0;

  public start(): boolean {
    if (this.isPlaying) return true;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.055, this.ctx.currentTime + 2.0);
      this.masterGain.connect(this.ctx.destination);

      this.isPlaying = true;
      this.chordIndex = 0;
      this.playWarmChord(this.chords[0]);

      this.intervalId = window.setInterval(() => {
        if (!this.isPlaying) return;
        this.chordIndex = (this.chordIndex + 1) % this.chords.length;
        this.playWarmChord(this.chords[this.chordIndex]);
      }, 4800);

      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  private playWarmChord(frequencies: number[]) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    frequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, now);

      const startOffset = idx * 0.14;
      env.gain.setValueAtTime(0.0001, now + startOffset);
      env.gain.linearRampToValueAtTime(0.22 / frequencies.length, now + startOffset + 1.1);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 4.9);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now + startOffset);
      osc.stop(now + 5.0);

      this.activeNodes.push(osc);
      osc.onended = () => {
        this.activeNodes = this.activeNodes.filter((node) => node !== osc);
      };
    });
  }

  public stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      } catch {
        // Ignore ramp errors if context is closing
      }
    }

    setTimeout(() => {
      if (!this.isPlaying && this.masterGain) {
        try {
          this.masterGain.disconnect();
        } catch {
          // Ignore disconnect errors
        }
        this.masterGain = null;
      }
    }, 850);
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new AmbientAudioPlayer();
