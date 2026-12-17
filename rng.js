/**
 * TrueRNG: Cryptographically unbiased random number generator using window.crypto.getRandomValues
 * with rejection sampling to avoid modulo bias.
 */
(function () {
  const MAX_UINT32 = 0xffffffff;

  function hasCrypto() {
    return typeof window !== "undefined" &&
      window.crypto &&
      typeof window.crypto.getRandomValues === "function";
  }

  function nextUint32() {
    if (hasCrypto()) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0];
    }
    return Math.floor(Math.random() * (MAX_UINT32 + 1));
  }

  const TrueRNG = {
    isCrypto: hasCrypto(),

    /**
     * Returns an unbiased integer in [0, max).
     */
    randInt(max) {
      if (!Number.isInteger(max) || max <= 0) return 0;
      if (max === 1) return 0;

      const limit = Math.floor((MAX_UINT32 + 1) / max) * max;
      let val;
      do {
        val = nextUint32();
      } while (val >= limit);
      return val % max;
    },

    /**
     * Fisher-Yates shuffle returning a new shuffled array.
     */
    shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = this.randInt(i + 1);
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    },

    /**
     * Picks one truly random element from an array.
     */
    pick(arr) {
      if (!arr || arr.length === 0) return undefined;
      return arr[this.randInt(arr.length)];
    },

    /**
     * Picks `count` random elements. If allowDuplicates is false and count <= arr.length,
     * guarantees distinct items via cryptographic shuffle.
     */
    pickMultiple(arr, count, allowDuplicates = false) {
      if (!arr || arr.length === 0 || count <= 0) return [];
      if (!allowDuplicates && count <= arr.length) {
        return this.shuffle(arr).slice(0, count);
      }
      const out = [];
      for (let i = 0; i < count; i++) {
        out.push(this.pick(arr));
      }
      return out;
    }
  };

  /**
   * AudioFX: Lightweight offline retro arcade synthesizer using Web Audio API.
   */
  const AudioFX = {
    enabled: true,
    ctx: null,

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    playTone(freq, duration, type = "square", gainVal = 0.08, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    },

    click() {
      this.playTone(540, 0.05, "square", 0.05);
    },

    openTile() {
      this.playTone(440, 0.07, "square", 0.06, 0);
      this.playTone(660, 0.09, "square", 0.06, 0.06);
    },

    cursed() {
      this.playTone(220, 0.14, "sawtooth", 0.08, 0);
      this.playTone(175, 0.18, "sawtooth", 0.08, 0.12);
      this.playTone(130, 0.25, "sawtooth", 0.09, 0.26);
    },

    correct() {
      this.playTone(523.25, 0.09, "square", 0.07, 0);
      this.playTone(659.25, 0.09, "square", 0.07, 0.08);
      this.playTone(783.99, 0.11, "square", 0.08, 0.16);
      this.playTone(1046.5, 0.2, "square", 0.08, 0.25);
    },

    wrong() {
      this.playTone(240, 0.14, "sawtooth", 0.07, 0);
      this.playTone(180, 0.22, "sawtooth", 0.07, 0.12);
    },

    tick() {
      this.playTone(880, 0.04, "triangle", 0.05);
    },

    rouletteTick() {
      this.playTone(720, 0.035, "square", 0.045);
    },

    powerup() {
      this.playTone(440, 0.07, "triangle", 0.08, 0);
      this.playTone(554.37, 0.07, "triangle", 0.08, 0.06);
      this.playTone(659.25, 0.07, "triangle", 0.08, 0.12);
      this.playTone(880, 0.18, "triangle", 0.09, 0.18);
    },

    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.1, 0.2, 0.3, 0.45, 0.56];
      notes.forEach((f, idx) => {
        this.playTone(f, idx === notes.length - 1 ? 0.35 : 0.1, "square", 0.08, times[idx]);
      });
    }
  };

  /**
   * Pure-JS synchronous FIPS 180-4 SHA-256 & RFC 2104 HMAC-SHA256
   * for Provably Fair gaming (commit-reveal serverSeed / clientSeed / nonce).
   */
  const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  const utf8Encoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;

  function toUtf8Bytes(input) {
    if (input instanceof Uint8Array) return input;
    const str = String(input);
    if (utf8Encoder) return utf8Encoder.encode(str);
    const out = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xff;
    return out;
  }

  function bytesToHex(bytes) {
    let hex = "";
    for (let i = 0; i < bytes.length; i++) {
      hex += bytes[i].toString(16).padStart(2, "0");
    }
    return hex;
  }

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256Bytes(input) {
    const msg = toUtf8Bytes(input);
    const len = msg.length;
    const bitLen = len * 8;
    const paddedLen = Math.ceil((len + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(msg);
    padded[len] = 0x80;

    const view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;

    const w = new Uint32Array(64);

    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = view.getUint32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let a = h0;
      let b = h1;
      let c = h2;
      let d = h3;
      let e = h4;
      let f = h5;
      let g = h6;
      let h = h7;

      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0;
      h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0;
      h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0;
      h7 = (h7 + h) >>> 0;
    }

    const digest = new Uint8Array(32);
    const outView = new DataView(digest.buffer);
    outView.setUint32(0, h0, false);
    outView.setUint32(4, h1, false);
    outView.setUint32(8, h2, false);
    outView.setUint32(12, h3, false);
    outView.setUint32(16, h4, false);
    outView.setUint32(20, h5, false);
    outView.setUint32(24, h6, false);
    outView.setUint32(28, h7, false);
    return digest;
  }

  function sha256Hex(input) {
    return bytesToHex(sha256Bytes(input));
  }

  function hmacSha256Bytes(keyInput, msgInput) {
    let key = toUtf8Bytes(keyInput);
    if (key.length > 64) {
      key = sha256Bytes(key);
    }

    const msg = toUtf8Bytes(msgInput);
    const ipad = new Uint8Array(64 + msg.length);
    const opad = new Uint8Array(64 + 32);

    for (let i = 0; i < 64; i++) {
      const k = i < key.length ? key[i] : 0;
      ipad[i] = k ^ 0x36;
      opad[i] = k ^ 0x5c;
    }
    ipad.set(msg, 64);

    const innerDigest = sha256Bytes(ipad);
    opad.set(innerDigest, 64);
    return sha256Bytes(opad);
  }

  function hmacSha256Hex(keyInput, msgInput) {
    return bytesToHex(hmacSha256Bytes(keyInput, msgInput));
  }

  /**
   * Provably Fair Engine (Stake/Primedice standard HMAC-SHA256 byte-to-float protocol).
   */
  const ProvablyFair = {
    sha256Hex,
    hmacSha256Hex,

    generateHexSeed(byteLen = 32) {
      const buf = new Uint8Array(byteLen);
      if (hasCrypto()) {
        window.crypto.getRandomValues(buf);
      } else {
        for (let i = 0; i < byteLen; i++) buf[i] = Math.floor(Math.random() * 256);
      }
      return bytesToHex(buf);
    },

    createSession(initialClientSeed = "kursumlija1537") {
      const serverSeed = this.generateHexSeed(32);
      return {
        serverSeed,
        serverSeedHash: sha256Hex(serverSeed),
        clientSeed: String(initialClientSeed || "kursumlija1537"),
        nonce: 0,
        history: []
      };
    },

    computeOutcome({ serverSeed, clientSeed, nonce, buckets = 8 }) {
      const message = `${clientSeed}:${nonce}:0`;
      const bytes = hmacSha256Bytes(serverSeed, message);
      const hmacHex = bytesToHex(bytes);

      const b0 = bytes[0];
      const b1 = bytes[1];
      const b2 = bytes[2];
      const b3 = bytes[3];

      const floatVal = (b0 / 256) + (b1 / 65536) + (b2 / 16777216) + (b3 / 4294967296);
      const index = Math.floor(floatVal * buckets);

      return {
        index,
        isWin: index % 2 === 0,
        floatVal,
        hmacHex,
        message,
        bytes: [b0, b1, b2, b3]
      };
    },

    verifySpin({ serverSeed, serverSeedHash, clientSeed, nonce, buckets = 8, expectedIndex }) {
      const computedHash = sha256Hex(serverSeed);
      const hashValid = computedHash === serverSeedHash;
      const outcome = this.computeOutcome({ serverSeed, clientSeed, nonce, buckets });
      const outcomeValid = outcome.index === expectedIndex;
      return {
        valid: hashValid && outcomeValid,
        hashValid,
        outcomeValid,
        computedHash,
        outcome
      };
    },

    selfTest() {
      const shaOk = sha256Hex("abc") ===
        "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
      const hmacOk = hmacSha256Hex("Jefe", "what do ya want for nothing?") ===
        "5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843";
      return shaOk && hmacOk;
    }
  };

  /**
   * IlahijaPlayer: Serene offline Bosnian ilahija instrumental synthesizer
   * (Ney flute + Saz drone/pluck + gentle Def pulse in Maqam Hijaz & Nihavend)
   * plus support for loading a custom local Bosnian ilahija MP3/WAV file.
   */
  const ILAHIJA_TRACKS = {
    hijaz: {
      name: "Kuršumlija (Mekam Hidžaz)",
      tempoMs: 520,
      drone: [146.83, 220.0], // D3 + A3
      // D4, Eb4, F#4, G4, A4, Bb4, C5, D5 contemplative Hijaz phrase
      notes: [
        [293.66, 2], [369.99, 1], [392.00, 1], [440.00, 2], [392.00, 1], [369.99, 1],
        [311.13, 2], [293.66, 2], [0, 1],
        [440.00, 2], [466.16, 1], [440.00, 1], [392.00, 2], [369.99, 1], [311.13, 1],
        [369.99, 1], [311.13, 1], [293.66, 3], [0, 1]
      ]
    },
    nihavend: {
      name: "Baščaršija Noć (Mekam Nihavend)",
      tempoMs: 560,
      drone: [146.83, 220.0],
      // D4, E4, F4, G4, A4, Bb4, C#5, D5 Nihavend phrase
      notes: [
        [293.66, 1], [329.63, 1], [349.23, 2], [392.00, 2], [440.00, 2],
        [466.16, 1], [440.00, 1], [392.00, 2], [349.23, 2], [0, 1],
        [440.00, 2], [554.37, 1], [587.33, 2], [466.16, 1], [440.00, 2],
        [392.00, 1], [349.23, 1], [329.63, 1], [293.66, 3]
      ]
    },
    saz: {
      name: "Sabahski Zikr (Saz i Nej)",
      tempoMs: 650,
      drone: [130.81, 196.0], // C3 + G3
      notes: [
        [261.63, 2], [311.13, 2], [392.00, 2], [349.23, 2],
        [311.13, 2], [293.66, 2], [261.63, 3], [0, 1],
        [392.00, 2], [440.00, 2], [392.00, 2], [349.23, 2],
        [311.13, 2], [293.66, 1], [261.63, 4]
      ]
    }
  };

  const IlahijaPlayer = {
    playing: false,
    userPaused: false,
    trackId: "hijaz",
    volume: 0.35,
    customAudio: null,
    customFileName: "",
    customObjectUrl: "",
    masterGain: null,
    stepTimer: null,
    stepIdx: 0,

    ensureBus() {
      try {
        const ctx = AudioFX.ensureContext ? AudioFX.ensureContext() : null;
        if (!ctx) return null;
        if (!this.masterGain) {
          this.masterGain = ctx.createGain();
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 1150;
          this.masterGain.gain.value = this.volume * 0.38;
          this.masterGain.connect(filter);
          filter.connect(ctx.destination);
        }
        return { ctx, bus: this.masterGain };
      } catch (e) {
        return null;
      }
    },

    playSynthStep() {
      if (!this.playing || this.customAudio) return;
      const track = ILAHIJA_TRACKS[this.trackId] || ILAHIJA_TRACKS.hijaz;
      const pair = track.notes[this.stepIdx % track.notes.length];
      const freq = pair[0];
      const beats = pair[1] || 1;
      const durSec = (beats * track.tempoMs) / 1000;

      const audio = this.ensureBus();
      if (audio) {
        const { ctx, bus } = audio;
        const now = ctx.currentTime;

        // Subtle Saz drone on phrase start / every 4 steps
        if (this.stepIdx % 4 === 0 && track.drone) {
          track.drone.forEach((df, di) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = di === 0 ? "triangle" : "sine";
            osc.frequency.setValueAtTime(df, now);
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(0.11, now + 0.12);
            g.gain.exponentialRampToValueAtTime(0.001, now + durSec * 2.2);
            osc.connect(g);
            g.connect(bus);
            osc.start(now);
            osc.stop(now + durSec * 2.25);
          });

          // Gentle Def frame-drum pulse
          const defOsc = ctx.createOscillator();
          const defGain = ctx.createGain();
          defOsc.type = "sine";
          defOsc.frequency.setValueAtTime(98, now);
          defOsc.frequency.exponentialRampToValueAtTime(56, now + 0.18);
          defGain.gain.setValueAtTime(0.14, now);
          defGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          defOsc.connect(defGain);
          defGain.connect(bus);
          defOsc.start(now);
          defOsc.stop(now + 0.24);
        }

        // Breathy Ney-flute voice
        if (freq > 0) {
          const osc = ctx.createOscillator();
          const sub = ctx.createOscillator();
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          const env = ctx.createGain();

          osc.type = "sine";
          sub.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);
          sub.frequency.setValueAtTime(freq, now);

          lfo.frequency.setValueAtTime(4.8, now);
          lfoGain.gain.setValueAtTime(2.5, now);
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);

          env.gain.setValueAtTime(0.001, now);
          env.gain.linearRampToValueAtTime(0.24, now + 0.14);
          env.gain.exponentialRampToValueAtTime(0.001, now + durSec * 0.96);

          osc.connect(env);
          sub.connect(env);
          env.connect(bus);

          osc.start(now);
          sub.start(now);
          lfo.start(now);
          osc.stop(now + durSec);
          sub.stop(now + durSec);
          lfo.stop(now + durSec);
        }
      }

      this.stepIdx++;
      this.stepTimer = setTimeout(() => this.playSynthStep(), beats * track.tempoMs);
    },

    start() {
      if (this.playing) return;
      this.playing = true;
      this.userPaused = false;

      if (this.customAudio) {
        this.customAudio.volume = this.volume;
        this.customAudio.play().catch(() => {});
        return;
      }

      clearTimeout(this.stepTimer);
      this.playSynthStep();
    },

    stop(byUser = false) {
      this.playing = false;
      if (byUser) this.userPaused = true;
      clearTimeout(this.stepTimer);
      this.stepTimer = null;
      if (this.customAudio) {
        try {
          this.customAudio.pause();
        } catch (e) {}
      }
    },

    toggle() {
      if (this.playing) {
        this.stop(true);
      } else {
        this.start();
      }
      return this.playing;
    },

    setTrack(trackId) {
      if (!ILAHIJA_TRACKS[trackId]) return;
      this.trackId = trackId;
      this.clearCustomFile(false);
      this.stepIdx = 0;
      if (this.playing) {
        clearTimeout(this.stepTimer);
        this.playSynthStep();
      }
    },

    setVolume(vol) {
      this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
      if (this.masterGain) {
        try {
          this.masterGain.gain.value = this.volume * 0.38;
        } catch (e) {}
      }
      if (this.customAudio) {
        this.customAudio.volume = this.volume;
      }
    },

    loadFile(file) {
      if (!file) return;
      this.clearCustomFile(false);
      const url = URL.createObjectURL(file);
      const audio = new Audio(url);
      audio.loop = true;
      audio.volume = this.volume;

      this.customAudio = audio;
      this.customObjectUrl = url;
      this.customFileName = file.name || "Moja ilahija";

      clearTimeout(this.stepTimer);
      this.playing = true;
      this.userPaused = false;
      audio.play().catch(() => {});
    },

    clearCustomFile(resumeSynth = true) {
      if (this.customAudio) {
        try {
          this.customAudio.pause();
        } catch (e) {}
        this.customAudio = null;
      }
      if (this.customObjectUrl) {
        try {
          URL.revokeObjectURL(this.customObjectUrl);
        } catch (e) {}
        this.customObjectUrl = "";
      }
      this.customFileName = "";
      if (resumeSynth && this.playing) {
        clearTimeout(this.stepTimer);
        this.playSynthStep();
      }
    },

    getState() {
      return {
        playing: this.playing,
        trackId: this.trackId,
        volume: this.volume,
        customFileName: this.customFileName
      };
    }
  };

  window.TrueRNG = TrueRNG;
  window.ProvablyFair = ProvablyFair;
  window.AudioFX = AudioFX;
  window.IlahijaPlayer = IlahijaPlayer;
})();