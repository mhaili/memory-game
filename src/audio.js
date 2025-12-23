export class AudioManager {
    constructor() {
        this.enabled = true;
        this.context = null;
    }

    init() {
        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API non supportée');
        }
    }

    playTone(frequency, duration, type = 'sine') {
        if (!this.enabled || !this.context) return;
        
        const oscillator = this.context.createOscillator();
        const gainNode = this.context.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.context.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.3, this.context.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + duration);
        
        oscillator.start(this.context.currentTime);
        oscillator.stop(this.context.currentTime + duration);
    }

    flip() {
        this.playTone(400, 0.1, 'sine');
    }

    match() {
        this.playTone(523, 0.1, 'sine');
        setTimeout(() => this.playTone(659, 0.1, 'sine'), 100);
        setTimeout(() => this.playTone(784, 0.15, 'sine'), 200);
    }

    noMatch() {
        this.playTone(200, 0.2, 'sawtooth');
    }

    combo() {
        this.playTone(600, 0.1, 'square');
        setTimeout(() => this.playTone(800, 0.1, 'square'), 100);
        setTimeout(() => this.playTone(1000, 0.15, 'square'), 200);
    }

    victory() {
        const notes = [523, 587, 659, 698, 784, 880, 988, 1047];
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 0.2, 'sine'), i * 150);
        });
    }

    click() {
        this.playTone(300, 0.05, 'sine');
    }

    toggle(enabled) {
        this.enabled = enabled;
    }
}
