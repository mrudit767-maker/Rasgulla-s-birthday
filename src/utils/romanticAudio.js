/**
 * Gentle Web Audio API romantic music-box fallback.
 * Plays a soft warm waltz/lullaby progression when no local audio file is present,
 * strictly triggered after a user interaction.
 */
class RomanticMelodyEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.timerId = null;
    this.stepIndex = 0;
    this.volume = 0.45;
    this.muted = false;

    // Romantic F-major / D-minor music box notes (Hz)
    this.notes = [
      523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, // C5 E5 G5 C6 G5 E5
      440.0, 523.25, 659.25, 880.0, 659.25, 523.25,   // A4 C5 E5 A5 E5 C5
      349.23, 440.0, 523.25, 698.46, 523.25, 440.0,   // F4 A4 C5 F5 C5 A4
      392.0, 493.88, 587.33, 783.99, 587.33, 493.88,  // G4 B4 D5 G5 D5 B4
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.25;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  playNote(freq) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 0.5, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.25;

    osc.connect(noteGain);
    osc2.connect(subGain);
    subGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.5);
    osc2.stop(now + 1.5);
  }

  start() {
    if (this.isPlaying) return;
    if (!this.ensureContext()) return;
    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const freq = this.notes[this.stepIndex % this.notes.length];
      this.playNote(freq);
      this.stepIndex += 1;
      this.timerId = setTimeout(tick, 480);
    };
    tick();
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  setVolume(vol) {
    this.volume = vol;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume * 0.25,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  setMuted(muted) {
    this.muted = muted;
    this.setVolume(this.volume);
  }
}

export const melodyEngine = new RomanticMelodyEngine();
