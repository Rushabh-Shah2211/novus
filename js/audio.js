// =========================================
// NOVUS | AUDIO SCAPES
// =========================================

class NovusAudio {
    constructor() {
        this.context = null;
        this.sounds = {};
        this.currentAmbience = null;
        this.masterGain = null;
        this.isMuted = false;
        this.init();
    }

    init() {
        // Create audio context on first user interaction
        const initContext = () => {
            if (!this.context) {
                this.context = new (window.AudioContext || window.webkitAudioContext)();
                this.masterGain = this.context.createGain();
                this.masterGain.connect(this.context.destination);
                this.masterGain.gain.value = 0.3; // 30% volume master
                
                this.loadSounds();
                document.removeEventListener('click', initContext);
            }
        };
        document.addEventListener('click', initContext);
    }

    loadSounds() {
        // Define soundscapes for different series
        this.sounds = {
            hover: this.createHoverSound(),
            ambient: {
                celestial: this.createCelestialAmbience(),
                urban: this.createUrbanAmbience(),
                alchemy: this.createAlchemyAmbience(),
                gallery: this.createGalleryAmbience()
            },
            click: this.createClickSound(),
            transition: this.createTransitionSound()
        };
    }

    createHoverSound() {
        return (frequency = 800) => {
            if (!this.context || this.isMuted) return;
            
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();
            
            osc.type = 'sine';
            osc.frequency.value = frequency;
            gain.gain.value = 0.02;
            
            osc.connect(gain);
            gain.connect(this.masterGain);
            
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + 0.1);
            osc.stop(this.context.currentTime + 0.1);
        };
    }

    createCelestialAmbience() {
        return () => {
            if (!this.context || this.isMuted) return;
            
            // Create space-like ambience
            const noise = this.context.createBufferSource();
            const bufferSize = 2 * this.context.sampleRate;
            const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
            const data = buffer.getChannelData(0);
            
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
                // Add gentle modulation
                data[i] *= Math.sin(i / 10000) * 0.5 + 0.5;
            }
            
            noise.buffer = buffer;
            noise.loop = true;
            
            const gainNode = this.context.createGain();
            gainNode.gain.value = 0.05;
            
            noise.connect(gainNode);
            gainNode.connect(this.masterGain);
            
            // Add occasional "star twinkle" sounds
            setInterval(() => {
                if (Math.random() > 0.7) {
                    this.sounds.hover(1200);
                }
            }, 5000);
            
            return noise;
        };
    }

    createUrbanAmbience() {
        return () => {
            if (!this.context || this.isMuted) return;
            
            // Low frequency rumble of city
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.value = 60;
            gain.gain.value = 0.01;
            
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start();
            
            return osc;
        };
    }

    createAlchemyAmbience() {
        return () => {
            if (!this.context || this.isMuted) return;
            
            // Bubbling, liquid sounds
            const noise = this.context.createBufferSource();
            const bufferSize = 1 * this.context.sampleRate;
            const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
            const data = buffer.getChannelData(0);
            
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.sin(i / 50) * Math.random();
            }
            
            noise.buffer = buffer;
            noise.loop = true;
            
            const gainNode = this.context.createGain();
            gainNode.gain.value = 0.03;
            
            noise.connect(gainNode);
            gainNode.connect(this.masterGain);
            
            return noise;
        };
    }

    createGalleryAmbience() {
        return () => {
            if (!this.context || this.isMuted) return;
            
            // Gallery ambience - soft wind, distant murmurs
            const noise = this.context.createBufferSource();
            const bufferSize = 3 * this.context.sampleRate;
            const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
            const data = buffer.getChannelData(0);
            
            for (let i = 0; i < bufferSize; i++) {
                data[i] = (Math.random() * 2 - 1) * 0.3;
                data[i] *= Math.sin(i / 5000) * 0.5 + 0.5;
            }
            
            noise.buffer = buffer;
            noise.loop = true;
            
            const gainNode = this.context.createGain();
            gainNode.gain.value = 0.02;
            
            noise.connect(gainNode);
            gainNode.connect(this.masterGain);
            
            return noise;
        };
    }

    createClickSound() {
        return () => {
            if (!this.context || this.isMuted) return;
            
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();
            
            osc.type = 'square';
            osc.frequency.value = 400;
            gain.gain.value = 0.05;
            
            osc.connect(gain);
            gain.connect(this.masterGain);
            
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + 0.05);
            osc.stop(this.context.currentTime + 0.05);
        };
    }

    createTransitionSound() {
        return () => {
            if (!this.context || this.isMuted) return;
            
            const osc1 = this.context.createOscillator();
            const osc2 = this.context.createOscillator();
            const gain = this.context.createGain();
            
            osc1.type = 'sine';
            osc2.type = 'sine';
            osc1.frequency.value = 200;
            osc2.frequency.value = 300;
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(this.masterGain);
            
            gain.gain.value = 0.02;
            
            osc1.start();
            osc2.start();
            
            gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + 0.3);
            osc1.stop(this.context.currentTime + 0.3);
            osc2.stop(this.context.currentTime + 0.3);
        };
    }

    playHover() {
        if (this.sounds.hover) {
            this.sounds.hover();
        }
    }

    playClick() {
        if (this.sounds.click) {
            this.sounds.click();
        }
    }

    playTransition() {
        if (this.sounds.transition) {
            this.sounds.transition();
        }
    }

    setAmbience(type) {
        // Stop current ambience
        if (this.currentAmbience) {
            try {
                this.currentAmbience.stop();
            } catch (e) {}
        }

        // Start new ambience
        if (this.sounds.ambient[type]) {
            this.currentAmbience = this.sounds.ambient[type]();
        }
    }

    pause() {
        if (this.context && this.context.state === 'running') {
            this.context.suspend();
        }
    }

    resume() {
        if (this.context && this.context.state === 'suspended') {
            this.context.resume();
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterGain) {
            this.masterGain.gain.value = this.isMuted ? 0 : 0.3;
        }
    }
}

// Initialize audio
window.NovusAudio = new NovusAudio();