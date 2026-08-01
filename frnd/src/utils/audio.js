// Web Audio API Sound Synthesizer for "The Story of Us"
// Generates gentle piano chords, ambient soundscapes, heartbeats, and chime SFX without requiring external MP3 files.

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlayingMusic = false;
    this.isMuted = false;
    this.musicTimer = null;
    this.volume = 0.4;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopMusic();
    } else if (this.isPlayingMusic) {
      this.startAmbientPiano();
    }
    return this.isMuted;
  }

  // Play a soft piano note with exponential decay and warm lowpass filter
  playPianoNote(freq, duration = 2.5, delay = 0) {
    if (this.isMuted) return;
    this.init();

    setTimeout(() => {
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Sine wave with low-pass filter gives a warm piano / rhodes feel
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + duration);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(this.volume * 0.35, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);
    }, delay * 1000);
  }

  // Continuous soothing ambient piano chord progression
  startAmbientPiano() {
    if (this.isPlayingMusic && !this.isMuted) return;
    this.init();
    this.isPlayingMusic = true;

    // Pentatonic romantic soothing frequencies (C4, D4, E4, G4, A4, C5, E5)
    const chords = [
      [261.63, 329.63, 392.00, 523.25], // C Major
      [220.00, 261.63, 329.63, 440.00], // A Minor
      [174.61, 261.63, 349.23, 440.00], // F Major
      [196.00, 246.94, 293.66, 392.00]  // G Major
    ];

    let chordIndex = 0;

    const playSequence = () => {
      if (!this.isPlayingMusic || this.isMuted) return;
      const currentChord = chords[chordIndex % chords.length];
      chordIndex++;

      currentChord.forEach((freq, idx) => {
        this.playPianoNote(freq, 4.0, idx * 0.35);
      });

      // Schedule next chord in 5.5 seconds
      this.musicTimer = setTimeout(playSequence, 5500);
    };

    playSequence();
  }

  stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  // Heartbeat pulse SFX for Intro
  playHeartbeat() {
    if (this.isMuted) return;
    this.init();
    const now = this.ctx.currentTime;

    const pulse = (time, freq, gainVal) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      osc.frequency.exponentialRampToValueAtTime(30, time + 0.18);

      gain.gain.setValueAtTime(gainVal * this.volume, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.18);
    };

    // Lub-Dub pulse
    pulse(now, 80, 0.6);
    pulse(now + 0.15, 65, 0.4);
  }

  // Magical Chime SFX for Star / Butterfly / Flower click
  playChime() {
    if (this.isMuted) return;
    this.init();
    const now = this.ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.50];

    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      gain.gain.setValueAtTime(0.15 * this.volume, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.2);
    });
  }

  // Celebration Fireworks / Confetti Pop sound
  playPop() {
    if (this.isMuted) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.15);

    gain.gain.setValueAtTime(0.3 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }
}

export const audio = new AudioEngine();
