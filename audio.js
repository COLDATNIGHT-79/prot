const Audio = {
    ctx: null, master: null, initialized: false,
    init() {
        if (this.initialized) return;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            if (this.ctx.state === 'suspended') this.ctx.resume();
            this.master = this.ctx.createGain();
            this.master.gain.value = 0.7 * (BGE.settings.sfxVol !== undefined ? BGE.settings.sfxVol : 1.0);
            this.master.connect(this.ctx.destination);
            this.initialized = true;
        } catch (e) { console.log('Audio unavailable'); }
    },
    play(type, freq, dur, vol) {
        if (!this.initialized) return;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = type || 'square';
        o.frequency.value = freq || 440;
        g.gain.value = vol || 0.3;
        g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + (dur || 0.2));
        o.connect(g); g.connect(this.master);
        o.start(); o.stop(this.ctx.currentTime + (dur || 0.2));
    },
    playFat(type, freq, dur, vol) {
        if (!this.initialized) return;
        const detune = 8;
        for (let d = -1; d <= 1; d += 2) {
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.type = type || 'square';
            o.frequency.value = freq + d * detune;
            g.gain.value = (vol || 0.3) * 0.6;
            g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + (dur || 0.2));
            o.connect(g); g.connect(this.master);
            o.start(); o.stop(this.ctx.currentTime + (dur || 0.2));
        }
    },
    noise(dur, vol) {
        if (!this.initialized) return;
        const bufferSize = this.ctx.sampleRate * (dur || 0.1);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
        const src = this.ctx.createBufferSource();
        src.buffer = buffer;
        const g = this.ctx.createGain();
        g.gain.value = vol || 0.15;
        g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + (dur || 0.1));
        src.connect(g); g.connect(this.master);
        src.start(); src.stop(this.ctx.currentTime + (dur || 0.1));
    },
    click() {
        this.play('square', 800, 0.06, 0.25);
        this.noise(0.02, 0.08);
    },
    buy() {
        this.playFat('square', 300, 0.12, 0.3);
        setTimeout(() => this.playFat('square', 500, 0.15, 0.25), 60);
        setTimeout(() => this.play('square', 700, 0.1, 0.15), 120);
        this.noise(0.05, 0.12);
    },
    sell() {
        this.playFat('sawtooth', 600, 0.12, 0.3);
        setTimeout(() => this.playFat('square', 900, 0.15, 0.25), 50);
        setTimeout(() => this.play('square', 1200, 0.1, 0.15), 100);
        this.noise(0.04, 0.1);
    },
    error() {
        this.playFat('sawtooth', 150, 0.4, 0.4);
        this.noise(0.15, 0.2);
        setTimeout(() => this.playFat('sawtooth', 100, 0.3, 0.3), 100);
    },
    tick() {
        this.play('square', 1200, 0.03, 0.15);
    },
    alarm() {
        this.playFat('square', 400, 0.2, 0.35);
        setTimeout(() => this.playFat('square', 600, 0.2, 0.3), 100);
        setTimeout(() => this.playFat('square', 800, 0.15, 0.25), 200);
        this.noise(0.1, 0.15);
    },
    win() {
        [400, 500, 600, 800, 1000].forEach((f, i) => {
            setTimeout(() => this.playFat('square', f, 0.25, 0.3), i * 100);
        });
        setTimeout(() => this.noise(0.2, 0.15), 400);
    },
    lose() {
        [400, 350, 300, 200, 100].forEach((f, i) => {
            setTimeout(() => this.playFat('sawtooth', f, 0.4, 0.35), i * 150);
        });
        setTimeout(() => this.noise(0.3, 0.2), 300);
    },
    dayStart() {
        [300, 400, 500, 650].forEach((f, i) => {
            setTimeout(() => this.playFat('triangle', f, 0.18, 0.3), i * 70);
        });
        this.noise(0.06, 0.1);
    },
    ambient() {
        if (!this.initialized) return;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.value = 55 + Math.random() * 30;
        g.gain.value = 0.06;
        g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 3);
        o.connect(g); g.connect(this.master);
        o.start(); o.stop(this.ctx.currentTime + 3);
    },

    peaceAudio: null,
    violenceAudio: null,
    musicLoaded: false,
    currentTrack: 'none', // 'peace' or 'violence'
    fadeInterval: null,

    loadMusic() {
        if (this.musicLoaded) return;

        this.peaceAudio = new window.Audio('peace.wav');
        this.peaceAudio.loop = true;
        this.peaceAudio.volume = 0;

        this.violenceAudio = new window.Audio('violence.wav');
        this.violenceAudio.loop = true;
        this.violenceAudio.volume = 0;

        const p1 = this.peaceAudio.play().catch(e => console.log('Music play block:', e));
        const p2 = this.violenceAudio.play().catch(e => console.log('Music play block:', e));

        this.musicLoaded = true;
    },

    crossfadeTo(track) {
        if (!this.musicLoaded) return;
        if (this.currentTrack === track) return;
        this.currentTrack = track;

        if (this.fadeInterval) clearInterval(this.fadeInterval);
        this.fadeInterval = setInterval(() => {
            let pVol = this.peaceAudio.volume;
            let vVol = this.violenceAudio.volume;
            const targetVol = 0.35;
            const step = 0.02; // Smoother crossfade steps

            if (track === 'peace') {
                pVol = Math.min(targetVol, pVol + step);
                vVol = Math.max(0, vVol - step);
            } else {
                pVol = Math.max(0, pVol - step);
                vVol = Math.min(targetVol, vVol + step);
            }

            try {
                this.peaceAudio.volume = pVol;
                this.violenceAudio.volume = vVol;
            } catch (e) { }

            if ((track === 'peace' && pVol >= targetVol && vVol <= 0) ||
                (track === 'violence' && vVol >= targetVol && pVol <= 0)) {
                clearInterval(this.fadeInterval);
            }
        }, 50);
    },

    updateVolumes() {
        if (this.master) {
            this.master.gain.value = 0.7 * BGE.settings.sfxVol;
        }
        if (this.peaceAudio && this.currentTrack === 'peace') {
            this.peaceAudio.volume = 0.35 * BGE.settings.musicVol;
        }
        if (this.violenceAudio && this.currentTrack === 'violence') {
            this.violenceAudio.volume = 0.35 * BGE.settings.musicVol;
        }
    }
};
