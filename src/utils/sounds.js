// Sound utility functions for game interactions
// Note: Using Web Audio API for sound generation since we don't have audio files

class SoundManager {
  constructor() {
    this.audioContext = null;
    this.enabled = true;
    this.initAudioContext();
  }

  initAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API not supported');
      this.enabled = false;
    }
  }

  playTone(frequency, duration = 0.2, type = 'sine') {
    if (!this.enabled || !this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  playPop() {
    this.playTone(800, 0.1, 'sine');
    setTimeout(() => this.playTone(400, 0.1, 'sine'), 50);
  }

  playSuccess() {
    this.playTone(523.25, 0.15); // C
    setTimeout(() => this.playTone(659.25, 0.15), 100); // E
    setTimeout(() => this.playTone(783.99, 0.3), 200); // G
  }

  playClick() {
    this.playTone(1000, 0.05, 'square');
  }

  playAnimalSound(animal) {
    // Simple tone representations of animal sounds
    const sounds = {
      cow: () => {
        this.playTone(200, 0.4, 'sawtooth');
      },
      dog: () => {
        this.playTone(400, 0.1, 'square');
        setTimeout(() => this.playTone(400, 0.1, 'square'), 150);
      },
      cat: () => {
        this.playTone(800, 0.2, 'sine');
        setTimeout(() => this.playTone(600, 0.2, 'sine'), 200);
      },
      duck: () => {
        this.playTone(600, 0.15, 'square');
        setTimeout(() => this.playTone(500, 0.15, 'square'), 150);
      },
      sheep: () => {
        this.playTone(300, 0.3, 'sawtooth');
      },
      pig: () => {
        this.playTone(250, 0.2, 'sine');
        setTimeout(() => this.playTone(200, 0.2, 'sine'), 200);
      }
    };

    if (sounds[animal]) {
      sounds[animal]();
    }
  }

  playColorSound(colorIndex) {
    const frequencies = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00];
    this.playTone(frequencies[colorIndex % frequencies.length], 0.2, 'sine');
  }
}

export const soundManager = new SoundManager();