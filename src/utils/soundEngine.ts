// Procedural Web Audio API sound design for simmering kitchen warmth, pour resonance, and brass chime.
// Zero external audio asset dependencies; responds only to explicit user Sound Toggle interactions.

class BissaraSoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private simmerInterval: number | null = null;
  private cachedVoices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        this.cachedVoices = window.speechSynthesis.getVoices();
      };
      loadVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public startAmbience(onSpeakState?: (speaking: boolean) => void): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (this.isPlaying) {
      this.speakCatchphrase(onSpeakState);
      return true;
    }
    this.isPlaying = true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.8);
    master.connect(ctx.destination);
    this.masterGain = master;

    // 1. Warm simmering cauldron lowpass brown/pink filtered noise
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;

    const steamGain = ctx.createGain();
    steamGain.gain.value = 0.25;

    noise.connect(filter);
    filter.connect(steamGain);
    steamGain.connect(master);
    noise.start();

    // 2. Gentle simmering bubble plops + pouring warmth
    this.simmerInterval = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      this.triggerSimmerBubble();
    }, 520);

    // 3. Initial chime + speak "أرا يوسف تالخشة!"
    this.playRevealChime();
    this.speakCatchphrase(onSpeakState);
    return true;
  }

  public speakCatchphrase(onSpeakState?: (speaking: boolean) => void): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const synth = window.speechSynthesis;
    const voices =
      this.cachedVoices.length > 0 ? this.cachedVoices : synth.getVoices();
    const moroccanVoice = voices.find((v) =>
      v.lang.toLowerCase().includes('ar-ma')
    );
    const arabicVoice =
      moroccanVoice ||
      voices.find((v) => v.lang.toLowerCase().startsWith('ar'));

    try {
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(
        arabicVoice ? 'أَرَا يُوسُفْ تَالْخْشَة!' : 'Ara Youssef talkhcha!'
      );
      if (arabicVoice) {
        utterance.voice = arabicVoice;
        utterance.lang = arabicVoice.lang;
      } else {
        utterance.lang = 'ar-MA';
      }
      utterance.rate = 0.94;
      utterance.pitch = 1.18;
      utterance.volume = 1.0;

      utterance.onstart = () => onSpeakState?.(true);
      utterance.onend = () => onSpeakState?.(false);
      utterance.onerror = () => onSpeakState?.(false);

      synth.speak(utterance);
    } catch {
      onSpeakState?.(false);
    }
  }

  public playPourWhoosh(): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = new BiquadFilterNode(ctx, {
      type: 'bandpass',
      frequency: 240,
      Q: 1.8,
    });

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(86, now + 0.9);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 1.1);
  }

  public playRevealChime(): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const notes = [293.66, 369.99, 440, 587.33]; // D major warm pentatonic feel
    notes.forEach((freq, idx) => {
      if (!this.masterGain) return;
      const start = ctx.currentTime + idx * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 1.15);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(start);
      osc.stop(start + 1.2);
    });
  }

  private triggerSimmerBubble(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const baseFreq = 180 + Math.random() * 240;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.08);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  public stopAmbience(): void {
    this.isPlaying = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    if (this.simmerInterval !== null) {
      window.clearInterval(this.simmerInterval);
      this.simmerInterval = null;
    }
    if (this.ctx && this.masterGain) {
      try {
        this.masterGain.gain.exponentialRampToValueAtTime(
          0.0001,
          this.ctx.currentTime + 0.25
        );
      } catch {
        // Ignore ramp error
      }
    }
    if (this.ctx) {
      const prevCtx = this.ctx;
      this.ctx = null;
      this.masterGain = null;
      window.setTimeout(() => {
        void prevCtx.close().catch(() => undefined);
      }, 280);
    }
  }
}

export const soundEngine = new BissaraSoundEngine();
