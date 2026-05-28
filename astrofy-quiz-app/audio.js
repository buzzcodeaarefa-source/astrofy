const audioManager = {
  ctx: null,
  musicEnabled: true,
  sfxEnabled: true,
  musicGain: null,
  activeNotes: [],
  musicInterval: null,
  
  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Load saved settings
      const savedMusic = localStorage.getItem('astrofy_music_enabled');
      const savedSfx = localStorage.getItem('astrofy_sfx_enabled');
      if (savedMusic !== null) this.musicEnabled = savedMusic === 'true';
      if (savedSfx !== null) this.sfxEnabled = savedSfx === 'true';
      
      // Start background music if enabled
      if (this.musicEnabled) {
        this.startMusic();
      }
    } catch (e) {
      console.error("Web Audio API not supported", e);
    }
  },
  
  startMusic() {
    if (!this.ctx) return;
    
    // Resume context if suspended (browser safety rules)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    // Stop any existing music first
    this.stopMusic();
    
    // Create master gain for background music (keep it soft)
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    this.musicGain.connect(this.ctx.destination);
    
    // Low Drone Oscillator (Deep Space Ambient)
    const droneOsc1 = this.ctx.createOscillator();
    const droneOsc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    
    droneOsc1.type = 'sine';
    droneOsc1.frequency.value = 55; // A1 node
    droneOsc2.type = 'triangle';
    droneOsc2.frequency.value = 110; // A2 node (detuned octave)
    
    filter.type = 'lowpass';
    filter.frequency.value = 200;
    filter.Q.value = 3;
    
    droneOsc1.connect(filter);
    droneOsc2.connect(filter);
    filter.connect(this.musicGain);
    
    droneOsc1.start();
    droneOsc2.start();
    
    this.activeNotes.push(droneOsc1, droneOsc2);
    
    // LFO to slowly sweep filter frequency (creates space-wind sensation)
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.04; // 25s sweep period
    lfoGain.gain.value = 90;
    
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    this.activeNotes.push(lfo);
    
    // Ambient Star Arpeggiator (generates soft, echoing star chimes)
    // Scale: A minor pentatonic (A3, C4, D4, E4, G4, A4, C5)
    const scale = [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    
    const playStarChime = () => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state === 'suspended') return;
      
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const delay = this.ctx.createDelay();
      const feedback = this.ctx.createGain();
      
      // Select random pitch from scale
      const freq = scale[Math.floor(Math.random() * scale.length)];
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      // Delay effect for cosmic echo
      delay.delayTime.value = 0.5;
      feedback.gain.value = 0.35;
      
      noteGain.gain.setValueAtTime(0, now);
      noteGain.gain.linearRampToValueAtTime(0.04, now + 1.5); // Smooth attack
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.0); // Slow release
      
      osc.connect(noteGain);
      noteGain.connect(this.musicGain);
      
      // Delay loop connection
      noteGain.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(this.musicGain);
      
      osc.start(now);
      osc.stop(now + 6.0);
    };
    
    // Run arpeggiator every 3 seconds
    this.musicInterval = setInterval(playStarChime, 3000);
    
    // Play the first note immediately
    playStarChime();
  },
  
  stopMusic() {
    this.activeNotes.forEach(node => {
      try {
        node.stop();
        node.disconnect();
      } catch (e) {}
    });
    this.activeNotes = [];
    
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    
    if (this.musicGain) {
      try { this.musicGain.disconnect(); } catch(e) {}
      this.musicGain = null;
    }
  },
  
  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    localStorage.setItem('astrofy_music_enabled', this.musicEnabled);
    if (this.musicEnabled) {
      if (!this.ctx) {
        this.init();
      } else {
        this.startMusic();
      }
    } else {
      this.stopMusic();
    }
    return this.musicEnabled;
  },
  
  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    localStorage.setItem('astrofy_sfx_enabled', this.sfxEnabled);
    return this.sfxEnabled;
  },
  
  playCorrect() {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    
    const now = this.ctx.currentTime;
    
    // Sparkle Chime: C5, E5, G5, C6 (Major arpeggio)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    
    notes.forEach((freq, idx) => {
      const playTime = now + (idx * 0.06);
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, playTime);
      
      gainNode.gain.setValueAtTime(0, playTime);
      gainNode.gain.linearRampToValueAtTime(0.06, playTime + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, playTime + 0.3);
      
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      
      osc.start(playTime);
      osc.stop(playTime + 0.35);
    });
  },
  
  playIncorrect() {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    
    // Descending low saw pitch (retro-ish error buzz)
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(75, now + 0.28);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, now);
    
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.12, now + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.32);
  },
  
  playTick() {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    
    // Short high pitch click
    osc.type = 'sine';
    osc.frequency.setValueAtTime(900, now);
    
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.03, now + 0.003);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    
    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.04);
  }
};

window.audioManager = audioManager;
