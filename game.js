/* ==========================================================================
   Eco-Memorice - Lógica del juego, pistas, confeti e insignias
   ========================================================================== */

(function () {
  const { CATEGORIES, BADGES, getMascotSVG } = window.EcoAssets;
  const audio = window.EcoAudio;

  const STORAGE_KEY = "eco_memorice_badges_v1";

  const LEVELS = {
    easy: { key: "easy", label: "Fácil", pairs: 3, next: "normal" },
    normal: { key: "normal", label: "Normal", pairs: 4, next: "super" },
    super: { key: "super", label: "Súper Eco", pairs: 6, next: null }
  };

  const ENCOURAGEMENTS = [
    "¡Casi! Prueba otra carta, tú puedes 💪",
    "¡Ups! Esas no eran pareja, intentemos otra vez 😊",
    "¡Buen intento! Recuerda dónde estaban 👀",
    "¡Sigue así! Cada intento te acerca más 🌟"
  ];

  const state = {
    mode: "classic", // "classic" | "recycle"
    level: "easy",   // "easy" | "normal" | "super"
    deck: [],
    flipped: [],
    matchedCount: 0,
    totalPairs: 3,
    moves: 0,
    isLocked: false,
    hintTimeout: null,
    unlockedBadges: loadBadges()
  };

  // Referencias al DOM
  const els = {
    screenStart: document.getElementById("screen-start"),
    screenGame: document.getElementById("screen-game"),
    btnHome: document.getElementById("btn-home"),
    btnSound: document.getElementById("btn-sound"),
    btnVoice: document.getElementById("btn-voice"),
    btnPlay: document.getElementById("btn-play"),
    btnHint: document.getElementById("btn-hint"),
    btnRestart: document.getElementById("btn-restart"),
    heroMascot: document.getElementById("hero-mascot"),
    gameMascot: document.getElementById("game-mascot"),
    winMascot: document.getElementById("win-mascot"),
    mascotMessage: document.getElementById("mascot-message"),
    statPairs: document.getElementById("stat-pairs"),
    statMoves: document.getElementById("stat-moves"),
    gameBoard: document.getElementById("game-board"),
    badgesList: document.getElementById("badges-list"),
    winModal: document.getElementById("win-modal"),
    winStars: document.getElementById("win-stars"),
    winTitle: document.getElementById("win-title"),
    winSubtitle: document.getElementById("win-subtitle"),
    winBadgeBox: document.getElementById("win-badge-box"),
    winBadgeIcon: document.getElementById("win-badge-icon"),
    winBadgeName: document.getElementById("win-badge-name"),
    btnPlayAgain: document.getElementById("btn-play-again"),
    btnNextLevel: document.getElementById("btn-next-level"),
    nextLevelIcon: document.getElementById("next-level-icon"),
    nextLevelLabel: document.getElementById("next-level-label"),
    btnWinHome: document.getElementById("btn-win-home"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    modeButtons: Array.from(document.querySelectorAll(".choice-card[data-mode]")),
    levelButtons: Array.from(document.querySelectorAll(".level-pill[data-level]"))
  };

  /* ------------------------------------------------------------------------
     Persistencia de Eco-Insignias
     ------------------------------------------------------------------------ */
  function loadBadges() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveBadges() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.unlockedBadges));
    } catch (_) {}
  }

  function unlockNextBadge() {
    const locked = BADGES.find((b) => !state.unlockedBadges.includes(b.id));
    if (locked) {
      state.unlockedBadges.push(locked.id);
      saveBadges();
      renderBadgesStrip();
      return { badge: locked, isNew: true };
    }
    const randomEarned = BADGES[Math.floor(Math.random() * BADGES.length)];
    return { badge: randomEarned, isNew: false };
  }

  function renderBadgesStrip() {
    els.badgesList.innerHTML = "";
    BADGES.forEach((b) => {
      const unlocked = state.unlockedBadges.includes(b.id);
      const slot = document.createElement("div");
      slot.className = `badge-slot ${unlocked ? "unlocked" : ""}`;
      slot.title = unlocked ? b.name : "Gana una partida para desbloquear";
      slot.setAttribute("aria-label", unlocked ? `Insignia ${b.name}` : "Insignia bloqueada");
      slot.textContent = unlocked ? b.icon : "?";
      els.badgesList.appendChild(slot);
    });
  }

  /* ------------------------------------------------------------------------
     Mascota Hoji y burbuja de texto
     ------------------------------------------------------------------------ */
  function setMascot(mood, text, { bounce = false, speak = false } = {}) {
    els.gameMascot.innerHTML = getMascotSVG(mood);
    if (text) {
      els.mascotMessage.textContent = text;
    }
    if (bounce) {
      els.gameMascot.classList.remove("bounce");
      void els.gameMascot.offsetWidth;
      els.gameMascot.classList.add("bounce");
    }
    if (speak && text) {
      audio.speak(text);
    }
  }

  /* ------------------------------------------------------------------------
     Utilidades del mazo
     ------------------------------------------------------------------------ */
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildDeck(mode, pairCount) {
    const chosen = shuffle(CATEGORIES).slice(0, pairCount);
    const cards = [];

    chosen.forEach((cat) => {
      if (mode === "classic") {
        // Dos tarjetas iguales del residuo (con color del contenedor para ir aprendiendo)
        for (let copy = 1; copy <= 2; copy++) {
          cards.push({
            uid: `${cat.id}-item-${copy}`,
            pairId: cat.id,
            category: cat,
            kind: "item",
            roleTag: cat.name,
            label: cat.itemName,
            svg: cat.itemSVG
          });
        }
      } else {
        // Modo Reciclaje: 1 tarjeta de Residuo + 1 tarjeta de su Contenedor
        cards.push({
          uid: `${cat.id}-item`,
          pairId: cat.id,
          category: cat,
          kind: "item",
          roleTag: "Residuo",
          label: cat.itemName,
          svg: cat.itemSVG
        });
        cards.push({
          uid: `${cat.id}-bin`,
          pairId: cat.id,
          category: cat,
          kind: "bin",
          roleTag: "Contenedor",
          label: cat.binName,
          svg: cat.binSVG
        });
      }
    });

    return shuffle(cards);
  }

  /* ------------------------------------------------------------------------
     Navegación de pantallas y controles
     ------------------------------------------------------------------------ */
  function showScreen(target) {
    audio.stopSpeaking();
    clearHint();
    els.winModal.classList.add("hidden");

    if (target === "start") {
      els.screenStart.classList.add("active");
      els.screenGame.classList.remove("active");
      els.btnHome.classList.add("hidden");
      renderBadgesStrip();
    } else {
      els.screenStart.classList.remove("active");
      els.screenGame.classList.add("active");
      els.btnHome.classList.remove("hidden");
    }
  }

  function updateHUD() {
    els.statPairs.textContent = `${state.matchedCount} / ${state.totalPairs}`;
    els.statMoves.textContent = String(state.moves);
  }

  /* ------------------------------------------------------------------------
     Inicio y renderizado de partida
     ------------------------------------------------------------------------ */
  function startGame() {
    const levelCfg = LEVELS[state.level];
    state.totalPairs = levelCfg.pairs;
    state.deck = buildDeck(state.mode, levelCfg.pairs);
    state.flipped = [];
    state.matchedCount = 0;
    state.moves = 0;
    state.isLocked = false;

    clearHint();
    showScreen("game");
    updateHUD();
    renderBoard();

    const introMsg =
      state.mode === "classic"
        ? "¡Encuentra las dos tarjetas iguales!"
        : "¡Une cada residuo con su tacho de reciclaje!";
    setMascot("happy", introMsg, { bounce: true, speak: true });
  }

  function renderBoard() {
    els.gameBoard.className = `game-board level-${state.level}`;
    els.gameBoard.innerHTML = "";

    state.deck.forEach((card, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "memory-card";
      btn.dataset.index = String(index);
      btn.dataset.pairId = card.pairId;
      btn.setAttribute("aria-label", `Carta ${index + 1}, boca abajo`);
      btn.style.setProperty("--card-bg", card.category.bgTint);
      btn.style.setProperty("--card-border", card.category.borderColor);
      btn.style.setProperty("--card-color", card.category.color);

      btn.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-back">
            <div class="card-back-emblem" aria-hidden="true">
              <svg class="button-icon"><use href="#reicon-recycle"></use></svg>
            </div>
          </div>
          <div class="card-face card-front">
            <span class="card-role-tag">${card.roleTag}</span>
            <div class="card-art">${card.svg}</div>
            <span class="card-label">${card.label}</span>
          </div>
        </div>
      `;

      btn.addEventListener("click", () => handleCardTap(btn, card));
      els.gameBoard.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     Interacción de cartas
     ------------------------------------------------------------------------ */
  function handleCardTap(cardEl, cardData) {
    if (state.isLocked) return;
    if (cardEl.classList.contains("flipped") || cardEl.classList.contains("matched")) return;

    clearHint();
    audio.playFlip();
    cardEl.classList.add("flipped");
    cardEl.setAttribute("aria-label", `${cardData.label} (${cardData.roleTag})`);
    state.flipped.push({ el: cardEl, data: cardData });

    if (state.flipped.length === 1) {
      const prompt =
        state.mode === "classic"
          ? `¡Encontraste: ${cardData.label}! ¿Dónde estará su pareja?`
          : cardData.kind === "item"
            ? `¡${cardData.label}! ¿En qué tacho se recicla?`
            : `¡${cardData.label}! ¿Qué residuo va aquí?`;
      setMascot("curious", prompt);
      return;
    }

    // Segunda carta volteada
    state.moves += 1;
    updateHUD();
    state.isLocked = true;

    const [first, second] = state.flipped;
    const isMatch = first.data.pairId === second.data.pairId;

    if (isMatch) {
      handleMatch(first, second);
    } else {
      handleMismatch(first, second);
    }
  }

  function handleMatch(first, second) {
    state.matchedCount += 1;
    updateHUD();

    setTimeout(() => {
      audio.playMatch();
      first.el.classList.add("matched", "just-matched");
      second.el.classList.add("matched", "just-matched");
      first.el.disabled = true;
      second.el.disabled = true;

      const cat = first.data.category;
      setMascot("celebrate", cat.tip, { bounce: true, speak: true });

      setTimeout(() => {
        first.el.classList.remove("just-matched");
        second.el.classList.remove("just-matched");
      }, 600);

      state.flipped = [];
      state.isLocked = false;

      if (state.matchedCount === state.totalPairs) {
        setTimeout(handleWin, 900);
      }
    }, 260);
  }

  function handleMismatch(first, second) {
    setTimeout(() => {
      audio.playMismatch();
      first.el.classList.add("mismatch");
      second.el.classList.add("mismatch");
      const msg = ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
      setMascot("oops", msg);
    }, 320);

    // Tiempo generoso (1.05s) para que los niños pequeños puedan memorizar bien
    setTimeout(() => {
      first.el.classList.remove("flipped", "mismatch");
      second.el.classList.remove("flipped", "mismatch");
      first.el.setAttribute("aria-label", `Carta ${Number(first.el.dataset.index) + 1}, boca abajo`);
      second.el.setAttribute("aria-label", `Carta ${Number(second.el.dataset.index) + 1}, boca abajo`);
      state.flipped = [];
      state.isLocked = false;
    }, 1150);
  }

  /* ------------------------------------------------------------------------
     Sistema de Pista amigable (💡)
     ------------------------------------------------------------------------ */
  function clearHint() {
    if (state.hintTimeout) {
      clearTimeout(state.hintTimeout);
      state.hintTimeout = null;
    }
    document.querySelectorAll(".memory-card.hint-glow").forEach((el) => {
      el.classList.remove("hint-glow");
    });
  }

  function giveHint() {
    if (state.isLocked || state.matchedCount === state.totalPairs) return;
    clearHint();

    const cards = Array.from(els.gameBoard.querySelectorAll(".memory-card:not(.matched)"));
    if (cards.length < 2) return;

    let targets = [];
    if (state.flipped.length === 1) {
      const openPairId = state.flipped[0].data.pairId;
      const partner = cards.find(
        (c) => c.dataset.pairId === openPairId && c !== state.flipped[0].el
      );
      if (partner) targets = [partner];
    } else {
      const firstCard = cards[0];
      const partner = cards.find(
        (c) => c.dataset.pairId === firstCard.dataset.pairId && c !== firstCard
      );
      if (partner) targets = [firstCard, partner];
    }

    if (targets.length) {
      audio.playHint();
      targets.forEach((c) => c.classList.add("hint-glow"));
      setMascot("happy", "¡Mira las cartas que brillan! ✨", { bounce: true });
      state.hintTimeout = setTimeout(clearHint, 1800);
    }
  }

  /* ------------------------------------------------------------------------
     Victoria + Estrellas + Confeti
     ------------------------------------------------------------------------ */
  function handleWin() {
    audio.playWin();
    launchConfetti();

    // Estrellas siempre positivas y motivadoras (mínimo 2 estrellas, 3 si lo hizo con pocos intentos)
    const threeStarLimit = state.totalPairs * 2;
    const stars = state.moves <= threeStarLimit ? "⭐⭐⭐" : "⭐⭐";
    const { badge, isNew } = unlockNextBadge();

    els.winMascot.innerHTML = getMascotSVG("celebrate");
    els.winStars.textContent = stars;
    els.winTitle.textContent = "¡Lo lograste, Eco-Héroe!";
    els.winSubtitle.textContent =
      state.mode === "recycle"
        ? `¡Reciclaste las ${state.totalPairs} parejas en ${state.moves} intentos!`
        : `¡Encontraste las ${state.totalPairs} parejas en ${state.moves} intentos!`;

    els.winBadgeIcon.textContent = badge.icon;
    els.winBadgeName.textContent = badge.name;
    els.winBadgeBox.querySelector(".win-badge-label").textContent = isNew
      ? "¡Nueva Eco-Insignia!"
      : "¡Insignia de Campeón!";

    // Botón siguiente nivel inteligente
    const nextLvl = LEVELS[state.level].next;
    if (nextLvl) {
      els.btnNextLevel.classList.remove("hidden");
      els.nextLevelIcon.setAttribute("href", "#reicon-rocket");
      els.nextLevelLabel.textContent = `Nivel ${LEVELS[nextLvl].label}`;
    } else if (state.mode === "classic") {
      els.btnNextLevel.classList.remove("hidden");
      els.nextLevelIcon.setAttribute("href", "#reicon-recycle");
      els.nextLevelLabel.textContent = "Probar ¡Al Contenedor!";
    } else {
      els.btnNextLevel.classList.add("hidden");
    }

    els.winModal.classList.remove("hidden");
    audio.speak("¡Bravo! ¡Lo lograste! Eres un súper eco héroe.");
  }

  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#22C55E", "#FACC15", "#3B82F6", "#F97316", "#EC4899", "#A855F7"];
    const pieces = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: 8 + Math.random() * 8,
      h: 6 + Math.random() * 10,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vrot;
        if (p.y < canvas.height + 30) alive = true;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (alive && frame < 220) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     Eventos de UI
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Selección de modo
    els.modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        audio.playClick();
        state.mode = btn.dataset.mode;
        els.modeButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("selected", active);
          b.setAttribute("aria-checked", String(active));
        });
      });
    });

    // Selección de nivel
    els.levelButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        audio.playClick();
        state.level = btn.dataset.level;
        els.levelButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("selected", active);
          b.setAttribute("aria-checked", String(active));
        });
      });
    });

    // Empezar a jugar
    els.btnPlay.addEventListener("click", () => {
      audio.playClick();
      startGame();
    });

    // Volver al inicio
    els.btnHome.addEventListener("click", () => {
      audio.playClick();
      showScreen("start");
    });

    // Pista y reiniciar
    els.btnHint.addEventListener("click", giveHint);
    els.btnRestart.addEventListener("click", () => {
      audio.playClick();
      startGame();
    });

    // Botones del modal de victoria
    els.btnPlayAgain.addEventListener("click", () => {
      audio.playClick();
      startGame();
    });

    els.btnNextLevel.addEventListener("click", () => {
      audio.playClick();
      const nextLvl = LEVELS[state.level].next;
      if (nextLvl) {
        state.level = nextLvl;
      } else if (state.mode === "classic") {
        state.mode = "recycle";
        state.level = "easy";
      }
      syncStartSelectors();
      startGame();
    });

    els.btnWinHome.addEventListener("click", () => {
      audio.playClick();
      showScreen("start");
    });

    // Controles de audio y voz
    els.btnSound.addEventListener("click", () => {
      const next = !audio.isSoundEnabled();
      audio.setSoundEnabled(next);
      els.btnSound.classList.toggle("active", next);
      els.btnSound.classList.toggle("muted", !next);
      els.btnSound.setAttribute("aria-pressed", String(next));
      els.btnSound.querySelector("use").setAttribute("href", next ? "#reicon-volume-high" : "#reicon-volume-slash");
    });

    els.btnVoice.addEventListener("click", () => {
      const next = !audio.isVoiceEnabled();
      audio.setVoiceEnabled(next);
      els.btnVoice.classList.toggle("active", next);
      els.btnVoice.classList.toggle("muted", !next);
      els.btnVoice.setAttribute("aria-pressed", String(next));
      if (next) {
        audio.speak("¡Hola! ¡Vamos a reciclar juntos!");
      }
    });
  }

  function syncStartSelectors() {
    els.modeButtons.forEach((b) => {
      const active = b.dataset.mode === state.mode;
      b.classList.toggle("selected", active);
      b.setAttribute("aria-checked", String(active));
    });
    els.levelButtons.forEach((b) => {
      const active = b.dataset.level === state.level;
      b.classList.toggle("selected", active);
      b.setAttribute("aria-checked", String(active));
    });
  }

  /* ------------------------------------------------------------------------
     Inicialización
     ------------------------------------------------------------------------ */
  function init() {
    els.heroMascot.innerHTML = getMascotSVG("happy");
    els.gameMascot.innerHTML = getMascotSVG("happy");
    renderBadgesStrip();
    bindEvents();
  }

  init();
})();
