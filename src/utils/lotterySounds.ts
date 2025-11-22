// F1-style sound effects for the driver lottery animation
// Uses Web Audio API to generate sounds programmatically
// Theme: Exciting gambling/slot machine feel leading into F1 cinematic reveal

class LotterySoundManager {
  private audioContext: AudioContext | null = null;
  private spinSoundInterval: ReturnType<typeof setInterval> | null = null;
  
  async init() {
    if (typeof window !== 'undefined' && !this.audioContext) {
      try {
        this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        if (this.audioContext.state === 'suspended') {
          await this.audioContext.resume();
        }
      } catch (error) {
        console.warn('Failed to initialize audio context:', error);
        this.audioContext = null;
      }
    } else if (this.audioContext && this.audioContext.state === 'suspended') {
      try {
        await this.audioContext.resume();
      } catch (error) {
        console.warn('Failed to resume audio context:', error);
      }
    }
  }

  // Start continuous "slot machine" spinning sound
  // Mid-range, exciting electronic blips
  async startSpinningSound() {
    try {
      if (!this.audioContext) await this.init();
      if (!this.audioContext) return;

      // Stop any existing sound
      this.stopSpinningSound();

      // Play a rapid sequence of notes to simulate a spinning wheel
      // Using a pentatonic scale for a "pleasant" gambling noise
      const baseFreqs = [440, 523.25, 587.33, 659.25, 783.99]; // A4, C5, D5, E5, G5
      let noteIndex = 0;

      this.spinSoundInterval = setInterval(() => {
        if (!this.audioContext) return;

        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.connect(gain);
        gain.connect(this.audioContext.destination);

        // Square wave for that classic arcade/slot feel
        osc.type = 'square';
        
        // Cycle through frequencies to create movement
        const freq = baseFreqs[noteIndex % baseFreqs.length];
        noteIndex++;

        osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);
        
        // Short, percussive envelope
        gain.gain.setValueAtTime(0.08, this.audioContext.currentTime); // Not too loud
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.08);

        osc.start(this.audioContext.currentTime);
        osc.stop(this.audioContext.currentTime + 0.08);
      }, 60); // Fast interval (60ms) for a blur effect

    } catch (error) {
      console.warn('Failed to start spin sound:', error);
    }
  }

  stopSpinningSound() {
    if (this.spinSoundInterval) {
      clearInterval(this.spinSoundInterval);
      this.spinSoundInterval = null;
    }
  }

  // Dramatic buildup during slowdown phase
  // Orchestral hits building tension in D Minor
  async playSlowdownTick(step: number, totalSteps: number) {
    try {
      if (!this.audioContext) await this.init();
      if (!this.audioContext) return;

      const now = this.audioContext.currentTime;
      const progress = step / totalSteps;

      // Rising tension chord tones: D4 -> F4 -> G4 -> A4 -> C#5 (tension!)
      const freqs = [293.66, 349.23, 392.00, 440.00, 554.37];
      const freq = freqs[Math.min(step, freqs.length - 1)];

      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      // Switch to sawtooth here for the "dramatic" phase transition
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      
      // Longer duration and louder as we get closer
      const duration = 0.15 + (progress * 0.2); 
      const volume = 0.1 + (progress * 0.15);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.02);
      gain.gain.linearRampToValueAtTime(0, now + duration);

      osc.start(now);
      osc.stop(now + duration);

    } catch (error) {
      console.warn('Failed to play slowdown tick:', error);
    }
  }

  // F1-style dramatic theme jingle
  async playRevealJingle() {
    try {
      if (!this.audioContext) await this.init();
      if (!this.audioContext) return;

      this.stopSpinningSound(); 

      const now = this.audioContext.currentTime;
      
      // F1 Theme Style Jingle (Brian Tyler style rising anthem)
      // Key of D Minor - Driving, heroic feel
      // Sequence: D4 -> F4 -> G4 -> A4 (held) -> C5 -> D5 (climax)
      const notes = [
        { freq: 293.66, start: 0, duration: 0.12 },    // D4
        { freq: 349.23, start: 0.12, duration: 0.12 }, // F4
        { freq: 392.00, start: 0.24, duration: 0.12 }, // G4
        { freq: 440.00, start: 0.36, duration: 0.40 }, // A4 (The "power" note)
        { freq: 523.25, start: 0.76, duration: 0.12 }, // C5
        { freq: 587.33, start: 0.88, duration: 0.60 }, // D5 (Final victory hit)
      ];

      // Add a bass root note for epicness (Octave below: D3)
      const bassOsc = this.audioContext.createOscillator();
      const bassGain = this.audioContext.createGain();
      bassOsc.connect(bassGain);
      bassGain.connect(this.audioContext.destination);
      bassOsc.type = 'sawtooth';
      bassOsc.frequency.value = 146.83; 
      
      bassGain.gain.setValueAtTime(0.2, now);
      bassGain.gain.linearRampToValueAtTime(0.2, now + 1.0);
      bassGain.gain.linearRampToValueAtTime(0, now + 1.5);
      bassOsc.start(now);
      bassOsc.stop(now + 1.5);

      notes.forEach((note) => {
        // Use Sawtooth for a "brass/engine" sound typical of F1 theme
        const oscillator = this.audioContext!.createOscillator();
        const gainNode = this.audioContext!.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext!.destination);

        oscillator.type = 'sawtooth';
        oscillator.frequency.value = note.freq;

        const noteStart = now + note.start;
        
        // Slightly smoother envelope for orchestral feel
        gainNode.gain.setValueAtTime(0, noteStart);
        gainNode.gain.linearRampToValueAtTime(0.25, noteStart + 0.02);
        gainNode.gain.linearRampToValueAtTime(0.25, noteStart + note.duration - 0.05);
        gainNode.gain.linearRampToValueAtTime(0, noteStart + note.duration);

        oscillator.start(noteStart);
        oscillator.stop(noteStart + note.duration);
      });
    } catch (error) {
      console.warn('Failed to play reveal jingle:', error);
    }
  }

  // Intro sound - Casino style startup
  async playIntroSound() {
    try {
      if (!this.audioContext) await this.init();
      if (!this.audioContext) return;

      const now = this.audioContext.currentTime;
      
      // Quick double chime to start
      [523.25, 1046.50].forEach((freq, i) => {
        const osc = this.audioContext!.createOscillator();
        const gain = this.audioContext!.createGain();
        
        osc.connect(gain);
        gain.connect(this.audioContext!.destination);
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + (i * 0.1));
        
        gain.gain.setValueAtTime(0.1, now + (i * 0.1));
        gain.gain.exponentialRampToValueAtTime(0.01, now + (i * 0.1) + 0.3);
        
        osc.start(now + (i * 0.1));
        osc.stop(now + (i * 0.1) + 0.3);
      });
    } catch (error) {
      console.warn('Failed to play intro sound:', error);
    }
  }
}

export const lotterySounds = new LotterySoundManager();
