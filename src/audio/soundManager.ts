/**
 * Procedural Web Audio API Sound Engine
 * Provides dark ambient drones, creepy music box melodies, reality warp soundscapes,
 * and atmospheric SFX without needing external audio file dependencies.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private musicBoxInterval: number | null = null;
  private heartbeatInterval: number | null = null;
  private isMuted: boolean = false;
  private currentDimension: 'NORMAL' | 'DUOTINE' = 'NORMAL';

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master channels
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.musicGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      this.sfxGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ctx && this.musicGain && this.sfxGain) {
      const targetGain = muted ? 0 : 1;
      this.musicGain.gain.setTargetAtTime(targetGain * 0.35, this.ctx.currentTime, 0.05);
      this.sfxGain.gain.setTargetAtTime(targetGain * 0.5, this.ctx.currentTime, 0.05);
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public startMusic() {
    this.initContext();
    if (!this.ctx || !this.musicGain) return;

    this.stopMusic();

    // Dark Ambient Sub Drone
    const drone = this.ctx.createOscillator();
    const droneFilter = this.ctx.createBiquadFilter();
    const droneGainNode = this.ctx.createGain();

    drone.type = 'sawtooth';
    drone.frequency.setValueAtTime(55, this.ctx.currentTime); // Low A1

    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(110, this.ctx.currentTime);

    droneGainNode.gain.setValueAtTime(0.08, this.ctx.currentTime);

    drone.connect(droneFilter);
    droneFilter.connect(droneGainNode);
    droneGainNode.connect(this.musicGain);

    drone.start();
    this.droneOsc = drone;
    this.droneGain = droneGainNode;

    // Creepy Music Box Melody (Eerie minor melody resembling Fran Bow / Alice)
    const melodyNotes = [
      440, 523.25, 659.25, 587.33, 523.25, 440, 392, 440,
      493.88, 523.25, 587.33, 659.25, 523.25, 392, 440, 329.63
    ];
    let noteIdx = 0;

    this.musicBoxInterval = window.setInterval(() => {
      if (this.isMuted || !this.ctx || !this.musicGain) return;

      const freq = melodyNotes[noteIdx % melodyNotes.length];
      noteIdx++;

      // In Duotine mode, notes are detuned and more haunting
      const detuneFactor = this.currentDimension === 'DUOTINE' ? (Math.random() * 20 - 10) : 0;
      this.playChimeNote(freq + detuneFactor);
    }, 720);
  }

  private playChimeNote(freq: number) {
    if (!this.ctx || !this.musicGain || this.isMuted) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = this.currentDimension === 'DUOTINE' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Chime envelope (sharp attack, slow bell decay)
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + 1.25);
  }

  public setDimension(dim: 'NORMAL' | 'DUOTINE') {
    this.currentDimension = dim;
    this.initContext();
    if (!this.ctx || !this.musicGain) return;

    if (dim === 'DUOTINE') {
      // Duotine reality warp: shift drone to dissonant frequency and start heartbeat
      if (this.droneOsc) {
        this.droneOsc.frequency.setTargetAtTime(46.25, this.ctx.currentTime, 0.2); // F#1
      }
      this.startHeartbeat();
      this.playRealityWarpSound();
    } else {
      // Normal reality
      if (this.droneOsc) {
        this.droneOsc.frequency.setTargetAtTime(55, this.ctx.currentTime, 0.2); // A1
      }
      this.stopHeartbeat();
      this.playRealityWarpSound(true);
    }
  }

  private startHeartbeat() {
    this.stopHeartbeat();
    this.heartbeatInterval = window.setInterval(() => {
      if (this.isMuted) return;
      this.playHeartbeatPulse();
    }, 1100);
  }

  private stopHeartbeat() {
    if (this.heartbeatInterval !== null) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  private playHeartbeatPulse() {
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    // First pulse "lub"
    this.playSubThump(now, 48, 0.18);
    // Second pulse "dub"
    this.playSubThump(now + 0.18, 42, 0.14);
  }

  private playSubThump(time: number, freq: number, duration: number) {
    if (!this.ctx || !this.sfxGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(25, time + duration);

    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  public playRealityWarpSound(returning: boolean = false) {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    filter.type = 'lowpass';

    if (returning) {
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.4);
      filter.frequency.setValueAtTime(300, now);
      filter.frequency.linearRampToValueAtTime(1500, now + 0.4);
    } else {
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.45);
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.linearRampToValueAtTime(200, now + 0.45);
    }

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.55);
  }

  public playPillSwallow() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    // Glass rattle + gulp
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.12);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playAmuletActivate() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    // Harmonic crystal bell chord (659Hz E5, 987Hz B5, 1318Hz E6)
    [659.25, 987.77, 1318.5].forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      osc.frequency.linearRampToValueAtTime(freq * 1.05, now + idx * 0.04 + 0.3);

      gain.gain.setValueAtTime(0, now + idx * 0.04);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.04 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.6);

      osc.connect(gain);
      gain.connect(this.sfxGain!);

      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.65);
    });
  }

  public playFootstep() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110 + Math.random() * 30, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.05);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.07);
  }

  public playItemPickup() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const notes = [587.33, 880]; // D5, A5
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.15, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);

      osc.connect(gain);
      gain.connect(this.sfxGain!);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.35);
    });
  }

  public playLockClick(success: boolean = false) {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(success ? 880 : 330, now);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (success ? 0.25 : 0.08));

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + (success ? 0.3 : 0.1));
  }

  public playCatMeow() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    // Gentle high pitch bend meow (520Hz -> 820Hz -> 650Hz)
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.linearRampToValueAtTime(820, now + 0.18);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.45);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.55);
  }

  public stopMusic() {
    if (this.musicBoxInterval !== null) {
      clearInterval(this.musicBoxInterval);
      this.musicBoxInterval = null;
    }
    this.stopHeartbeat();
    if (this.droneOsc) {
      try {
        this.droneOsc.stop();
        this.droneOsc.disconnect();
      } catch {
        // ignore
      }
      this.droneOsc = null;
    }
  }
}

export const soundManager = new SoundEngine();
