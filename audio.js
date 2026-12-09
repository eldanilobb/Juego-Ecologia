/* ==========================================================================
   Eco-Memorice - Sonidos sintetizados (Web Audio API) y Voz Guía en Español
   ========================================================================== */

window.EcoAudio = (function () {
  let ctx = null;
  let soundEnabled = true;
  let voiceEnabled = true;
  let spanishVoice = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, { type = "sine", volume = 0.16, delay = 0, slideTo = null } = {}) {
    if (!soundEnabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playFlip() {
    playTone(340, 0.11, { type: "triangle", volume: 0.14, slideTo: 540 });
  }

  function playClick() {
    playTone(460, 0.07, { type: "sine", volume: 0.1, slideTo: 620 });
  }

  function playMatch() {
    // Acorde alegre estilo xilófono (Do - Mi - Sol - Do alto)
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.24, { type: "triangle", volume: 0.15, delay: idx * 0.075 });
    });
  }

  function playMismatch() {
    // Sonido suave y simpático (nunca asusta ni regaña)
    playTone(320, 0.14, { type: "sine", volume: 0.11, slideTo: 245 });
    playTone(245, 0.16, { type: "sine", volume: 0.1, delay: 0.11, slideTo: 200 });
  }

  function playHint() {
    playTone(698.46, 0.14, { type: "sine", volume: 0.11 });
    playTone(880, 0.2, { type: "sine", volume: 0.12, delay: 0.09 });
  }

  function playWin() {
    const melody = [
      { f: 523.25, d: 0.16, t: 0.0 },
      { f: 659.25, d: 0.16, t: 0.13 },
      { f: 783.99, d: 0.16, t: 0.26 },
      { f: 1046.5, d: 0.26, t: 0.39 },
      { f: 783.99, d: 0.14, t: 0.62 },
      { f: 1046.5, d: 0.45, t: 0.76 }
    ];
    melody.forEach((m) => {
      playTone(m.f, m.d, { type: "triangle", volume: 0.17, delay: m.t });
    });
  }

  /* ---- Voz guía en Español (Web Speech API) ---- */
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) return;
    spanishVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("es-419")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("es-mx")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("es-cl")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("es")) ||
      null;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speak(text) {
    if (!voiceEnabled || !("speechSynthesis" in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = spanishVoice ? spanishVoice.lang : "es-ES";
      if (spanishVoice) utter.voice = spanishVoice;
      utter.rate = 0.98;
      utter.pitch = 1.15; // Tono alegre y amigable para niños
      utter.volume = 0.95;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Silencio seguro si el navegador bloquea síntesis de voz
    }
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function setSoundEnabled(val) {
    soundEnabled = Boolean(val);
    if (soundEnabled) playClick();
  }

  function setVoiceEnabled(val) {
    voiceEnabled = Boolean(val);
    if (!voiceEnabled) stopSpeaking();
  }

  return {
    playFlip,
    playClick,
    playMatch,
    playMismatch,
    playHint,
    playWin,
    speak,
    stopSpeaking,
    setSoundEnabled,
    setVoiceEnabled,
    isSoundEnabled: () => soundEnabled,
    isVoiceEnabled: () => voiceEnabled
  };
})();
