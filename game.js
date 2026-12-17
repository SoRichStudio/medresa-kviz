/**
 * Medresa Kviz – Core Game Engine
 * Uses PixelIcons (window.PixelIcons), TrueRNG (window.TrueRNG), AudioFX (window.AudioFX),
 * and data globals (CATEGORIES, GHM_TIPS, POWERUP_POOL, BACKUP_QUESTIONS).
 */
(function () {
  let teams = [];
  let selectedTeamIndex = 0;
  let openCategoryIndex = null;
  let activeCategories = [];
  let selectedCategoryIndices = new Set();
  let boardState = [];
  let activeTile = null;
  let backupIdx = 0;

  // Armed / modal flags for the answering team
  let doubleActive = false;
  let tripleRiskActive = false;
  let shieldActive = false;
  let secondChanceActive = false;
  let secondChanceUsedOnTile = false;

  // Pending opponent curse: team index that armed "curse", or null
  let pendingCurseFromTeam = null;

  // Timer state
  let timerDefaultSeconds = 30;
  let timerSecondsLeft = 0;
  let timerRunning = false;
  let timerInterval = null;
  let bonusTimerSeconds = 0;

  // Tip bar state
  let currentTipIndex = 0;

  // Roulette & target modal state
  let rouletteSpinning = false;
  let pendingTargetAction = null; // { sourceTeamIdx, puIdx, pu }

  // Bet roulette, scheduled triggers & Provably Fair state
  let betTeamIndex = 0;
  let betSpinning = false;
  let betWheelRotation = 0;
  let questionsCompletedCount = 0;
  let correctAnswersCount = 0;
  let pendingEventQueue = [];
  let openingRollTimers = [];
  let openingRollTargets = [];
  let openingRollActive = false;
  let curseDrawSpinning = false;
  let betOfferSpinning = false;
  let betSpinCompletedForOffer = false;
  let pfSession = null;
  let pfLastSpin = null;

  const MEDRESA_PRESET_NAMES = new Set([
    "Gazi Husrev-begova medresa",
    "Islam",
    "Kur'an i Poslanici",
    "Islamska civilizacija",
    "Sarajevo i Baščaršija",
    "Bosna i Hercegovina",
    "Muzika i Ilahije",
    "Mozgalice"
  ]);

  const FUN_PRESET_NAMES = new Set([
    "Sport",
    "Životinje i Priroda",
    "Svemir i Planete",
    "Geografija i Svijet",
    "Hrana i Kuhinja",
    "Igrice i Tech",
    "Filmovi i Crtići",
    "Automobili",
    "Superjunaci",
    "Rekordi i Zanimljivosti"
  ]);

  function iconSvg(name, extraClass) {
    if (window.PixelIcons && typeof window.PixelIcons.svg === "function") {
      return window.PixelIcons.svg(name, extraClass);
    }
    return "";
  }

  function hydrateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach(el => {
      const key = el.getAttribute("data-icon");
      if (key) {
        el.innerHTML = iconSvg(key);
      }
    });
  }

  function init() {
    selectedCategoryIndices = new Set(CATEGORIES.map((_, i) => i));
    currentTipIndex = TrueRNG.randInt(GHM_TIPS.length);
    renderTip();

    const container = document.getElementById("team-inputs");
    container.innerHTML = "";
    ["Ekipa 1", "Ekipa 2", "Ekipa 3", "Ekipa 4"].forEach(name => addTeamInput(name));
    renderThemeChips();
    hydrateStaticIcons();
    updateSoundButton();
    updateMusicUI();
    restoreSpotifyFromStorage();

    document.addEventListener("keydown", handleGlobalKeys);
    document.addEventListener("click", (e) => {
      const wrap = document.getElementById("settings-menu-wrap");
      if (wrap && !wrap.contains(e.target)) {
        closeSettingsMenu();
      }
    });
  }

  function handleGlobalKeys(e) {
    if (e.key === "Escape") {
      closeSettingsMenu();
      closeThemePickerModal();
    }
    const qModalOpen = document.getElementById("question-modal").classList.contains("open");
    if (!qModalOpen) return;

    if (e.key === "Escape") {
      closeModal(false);
    } else if (e.code === "Space" && document.activeElement.tagName !== "BUTTON") {
      e.preventDefault();
      revealAnswer();
    }
  }

  // ---- GHM Tip Banner ----
  function renderTip() {
    const textEl = document.getElementById("ghm-tip-text");
    if (textEl && GHM_TIPS.length > 0) {
      textEl.textContent = GHM_TIPS[currentTipIndex % GHM_TIPS.length];
    }
  }

  function nextTip() {
    AudioFX.click();
    currentTipIndex = (currentTipIndex + 1) % GHM_TIPS.length;
    renderTip();
  }

  // ---- Setup Screen ----
  function addTeamInput(value = "") {
    const container = document.getElementById("team-inputs");
    const count = container.children.length + 1;
    const row = document.createElement("div");
    row.className = "team-row";
    row.innerHTML = `
      <input type="text" placeholder="Ime ekipe ${count}" value="${escapeHtml(value || "Ekipa " + count)}" />
      <button class="btn btn-red" type="button" onclick="this.parentElement.remove()">X</button>
    `;
    container.appendChild(row);
  }

  function applyThemePreset(preset) {
    AudioFX.click();
    if (preset === "all") {
      selectedCategoryIndices = new Set(CATEGORIES.map((_, i) => i));
    } else if (preset === "medresa") {
      selectedCategoryIndices = new Set(
        CATEGORIES.map((c, i) => (MEDRESA_PRESET_NAMES.has(c.name) ? i : -1)).filter(i => i >= 0)
      );
    } else if (preset === "fun") {
      selectedCategoryIndices = new Set(
        CATEGORIES.map((c, i) => (FUN_PRESET_NAMES.has(c.name) ? i : -1)).filter(i => i >= 0)
      );
    }
    renderThemeChips();
  }

  function renderThemeChips() {
    const chips = document.getElementById("theme-chips");
    chips.innerHTML = "";
    CATEGORIES.forEach((cat, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `theme-chip ${selectedCategoryIndices.has(idx) ? "selected" : ""}`;
      btn.textContent = cat.name;
      btn.onclick = () => {
        AudioFX.click();
        if (selectedCategoryIndices.has(idx)) {
          if (selectedCategoryIndices.size <= 3) {
            showToast("Mora biti izabrano bar 3 teme!");
            return;
          }
          selectedCategoryIndices.delete(idx);
        } else {
          selectedCategoryIndices.add(idx);
        }
        renderThemeChips();
      };
      chips.appendChild(btn);
    });
  }

  function createPowerupInstance(template) {
    return { ...template, used: false, armed: false };
  }

  function startGame() {
    const inputs = document.querySelectorAll("#team-inputs input");
    const names = Array.from(inputs).map(i => i.value.trim()).filter(Boolean);
    if (names.length < 2) {
      showToast("Unesi bar 2 ekipe!");
      return;
    }

    const puCount = parseInt(document.getElementById("powerups-count").value, 10);
    timerDefaultSeconds = parseInt(document.getElementById("timer-seconds").value, 10);

    teams = names.map(name => ({
      name,
      score: 0,
      blocked: false,
      cursedNextRound: false,
      powerups: []
    }));

    selectedTeamIndex = 0;
    openCategoryIndex = null;
    bonusTimerSeconds = 0;
    pendingCurseFromTeam = null;
    questionsCompletedCount = 0;
    correctAnswersCount = 0;
    pendingEventQueue = [];
    pfSession = ProvablyFair.createSession("kursumlija1537");
    pfLastSpin = null;
    initBoardState();

    document.getElementById("setup-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    document.getElementById("game-header-actions").classList.remove("hidden");
    const gameSettings = document.getElementById("settings-game-only");
    if (gameSettings) gameSettings.classList.remove("hidden");

    AudioFX.powerup();
    if (window.IlahijaPlayer && !IlahijaPlayer.userPaused && !IlahijaPlayer.playing) {
      IlahijaPlayer.start();
    }
    updateMusicUI();
    updatePowerupCountdownUI();
    updateRuletCountdownUI();
    updateCurseCountdownUI();
    renderTeams();
    renderBoard();

    if (puCount > 0) {
      startOpeningPowerupRoll(puCount);
    } else {
      showToast("Igra počinje!");
    }
  }

  function initBoardState() {
    activeCategories = CATEGORIES.filter((_, i) => selectedCategoryIndices.has(i));
    boardState = activeCategories.map(cat =>
      cat.questions.map(tier => ({
        usedItems: tier.pool.map(() => false),
        cursedItems: tier.pool.map(() => false)
      }))
    );

    const cursedTotal = parseInt(document.getElementById("cursed-count").value, 10);
    const allCoords = [];
    activeCategories.forEach((cat, cIdx) => {
      cat.questions.forEach((tier, qIdx) => {
        tier.pool.forEach((_, itemIdx) => {
          allCoords.push([cIdx, qIdx, itemIdx]);
        });
      });
    });

    const shuffled = TrueRNG.shuffle(allCoords);
    for (let k = 0; k < Math.min(cursedTotal, shuffled.length); k++) {
      const [c, q, itemIdx] = shuffled[k];
      boardState[c][q].cursedItems[itemIdx] = true;
    }
  }

  function resetBoardKeepTeams() {
    AudioFX.click();
    openCategoryIndex = null;
    pendingCurseFromTeam = null;
    questionsCompletedCount = 0;
    correctAnswersCount = 0;
    pendingEventQueue = [];
    teams.forEach(t => {
      t.cursedNextRound = false;
      t.powerups.forEach(p => {
        if (p.id === "curse") p.armed = false;
      });
    });
    initBoardState();
    updatePowerupCountdownUI();
    updateRuletCountdownUI();
    updateCurseCountdownUI();
    renderTeams();
    renderBoard();
    showToast("Nova tabla je spremna (prokleta polja ponovo nasumično raspoređena)!");
  }

  function backToSetup() {
    AudioFX.click();
    stopTimer();
    pendingCurseFromTeam = null;
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("game-header-actions").classList.add("hidden");
    const gameSettings = document.getElementById("settings-game-only");
    if (gameSettings) gameSettings.classList.add("hidden");
    document.getElementById("setup-screen").classList.remove("hidden");
  }

  // ---- Teams & Scoreboard ----
  function renderTeams() {
    const bar = document.getElementById("teams-bar");
    bar.innerHTML = "";

    teams.forEach((team, idx) => {
      const card = document.createElement("div");
      card.className = `team-card ${idx === selectedTeamIndex ? "active" : ""} ${team.blocked ? "blocked" : ""} ${team.cursedNextRound ? "cursed-next" : ""}`;
      card.onclick = (e) => {
        if (e.target.closest("button")) return;
        AudioFX.click();
        selectedTeamIndex = idx;
        renderTeams();
      };

      const puHtml = team.powerups.map((pu, pIdx) => `
        <button
          class="powerup-badge ${pu.used ? "used" : ""} ${pu.armed ? "armed" : ""}"
          title="${escapeHtml(pu.desc)}"
          onclick="usePowerup(${idx}, ${pIdx}, event)"
        >${iconSvg(pu.iconKey)} ${escapeHtml(pu.label)}</button>
      `).join("");

      const activeIndicator = idx === selectedTeamIndex ? `${iconSvg("arrow_right")} ` : "";
      const blockedIndicator = team.blocked ? ` ${iconSvg("ban")}` : "";
      const cursedBadge = team.cursedNextRound
        ? `<div class="team-cursed-tag">${iconSvg("skull")} PROKLET SLJEDEĆI KRUG</div>`
        : "";

      card.innerHTML = `
        <div class="team-header">
          <div class="team-name">${activeIndicator}${escapeHtml(team.name)}${blockedIndicator}</div>
          <div class="team-score ${team.score < 0 ? "negative" : ""}">${team.score}</div>
        </div>
        ${cursedBadge}
        <div class="team-controls">
          <button class="mini-btn minus" onclick="adjustScore(${idx}, -100, event)">-100</button>
          <button class="mini-btn minus" onclick="adjustScore(${idx}, -50, event)">-50</button>
          <button class="mini-btn plus" onclick="adjustScore(${idx}, 50, event)">+50</button>
          <button class="mini-btn plus" onclick="adjustScore(${idx}, 100, event)">+100</button>
          <button class="mini-btn" onclick="toggleBlock(${idx}, event)">${team.blocked ? "ODBLOK" : "BLOK"}</button>
        </div>
        <div class="powerups-list">${puHtml}</div>
      `;
      bar.appendChild(card);
    });
  }

  function adjustScore(teamIdx, delta, event) {
    if (event) event.stopPropagation();
    AudioFX.click();
    teams[teamIdx].score += delta;
    renderTeams();
  }

  function toggleBlock(teamIdx, event) {
    if (event) event.stopPropagation();
    AudioFX.click();
    teams[teamIdx].blocked = !teams[teamIdx].blocked;
    renderTeams();
  }

  function nextTurn(options = {}) {
    if (!teams.length) return;
    if (!options.silent) AudioFX.click();

    const skippedNames = [];
    let nextIdx = (selectedTeamIndex + 1) % teams.length;

    for (let i = 0; i < teams.length; i++) {
      if (teams[nextIdx].blocked) {
        teams[nextIdx].blocked = false;
        skippedNames.push(teams[nextIdx].name);
        nextIdx = (nextIdx + 1) % teams.length;
      } else {
        break;
      }
    }

    selectedTeamIndex = nextIdx;
    renderTeams();

    if (skippedNames.length > 0) {
      showToast(`${skippedNames.join(", ")} preskače ovaj krug (Blokada).`);
    } else if (!options.silent) {
      showToast(`Na redu je: ${teams[selectedTeamIndex].name}`);
    }
  }

  // ---- Power-Ups ----
  function syncArmedFlagsForTeam(team) {
    doubleActive = team.powerups.some(p => p.id === "double" && p.armed && !p.used);
    tripleRiskActive = team.powerups.some(p => p.id === "triple_risk" && p.armed && !p.used);
    shieldActive = team.powerups.some(p => p.id === "shield" && p.armed && !p.used);
    secondChanceActive = team.powerups.some(p => p.id === "second_chance" && p.armed && !p.used);
  }

  function usePowerup(teamIdx, puIdx, event) {
    if (event) event.stopPropagation();
    const team = teams[teamIdx];
    const pu = team.powerups[puIdx];
    if (pu.used) return;

    // Opponent Curse ("curse")
    if (pu.id === "curse") {
      // If a DIFFERENT team currently has a question modal open, curse THAT opponent's question immediately
      if (activeTile && selectedTeamIndex !== teamIdx) {
        const oppTeam = teams[selectedTeamIndex];
        pu.armed = false;
        pu.used = true;
        if (pendingCurseFromTeam === teamIdx) {
          pendingCurseFromTeam = null;
        }

        const shieldPu = oppTeam.powerups.find(p => p.id === "shield" && p.armed && !p.used);
        if (shieldPu) {
          shieldPu.armed = false;
          shieldPu.used = true;
          syncArmedFlagsForTeam(oppTeam);
          AudioFX.powerup();
          showToast(`${oppTeam.name} blokira kletvu od ${team.name} pomoću Štita!`);
        } else {
          activeTile.cursed = true;
          AudioFX.cursed();
          showToast(`${team.name} baca kletvu na pitanje ekipe ${oppTeam.name}!`);
        }

        updateModalUI();
        renderTeams();
        return;
      }

      // Otherwise arm/un-arm pending curse until a different team opens a question
      pu.armed = !pu.armed;
      AudioFX.powerup();
      if (pu.armed) {
        teams.forEach((otherTeam, oIdx) => {
          if (oIdx !== teamIdx) {
            otherTeam.powerups.forEach(p => {
              if (p.id === "curse" && p.armed && !p.used) p.armed = false;
            });
          }
        });
        pendingCurseFromTeam = teamIdx;
        showToast(`${team.name} priprema kletvu za sljedeću protivničku ekipu!`);
      } else {
        if (pendingCurseFromTeam === teamIdx) {
          pendingCurseFromTeam = null;
        }
        showToast(`${team.name}: ${pu.label} otkazan!`);
      }
      renderTeams();
      return;
    }

    if (pu.type === "arm") {
      pu.armed = !pu.armed;
      AudioFX.powerup();

      // Mutual exclusion between "double" and "triple_risk" on the same team
      if (pu.armed && (pu.id === "double" || pu.id === "triple_risk")) {
        const oppositeId = pu.id === "double" ? "triple_risk" : "double";
        team.powerups.forEach(p => {
          if (p.id === oppositeId && p.armed && !p.used) {
            p.armed = false;
          }
        });
      }

      const statusTxt = pu.armed ? "aktiviran" : "otkazan";
      showToast(`${team.name}: ${pu.label} ${statusTxt}!`);
      if (activeTile && teamIdx === selectedTeamIndex) {
        syncArmedFlagsForTeam(team);
        updateModalUI();
      }
      renderTeams();
      return;
    }

    if (pu.type === "target") {
      AudioFX.click();
      openTargetModal(teamIdx, puIdx, pu);
      return;
    }

    if (pu.id === "swap") {
      if (activeTile) {
        pu.armed = false;
        pu.used = true;
        swapQuestion();
      } else {
        pu.armed = !pu.armed;
        AudioFX.powerup();
        showToast(pu.armed ? `${team.name} priprema Zamjenu pitanja!` : `${team.name}: Zamjena otkazana.`);
        renderTeams();
      }
      return;
    }

    if (pu.id === "extra_time") {
      pu.used = true;
      AudioFX.powerup();
      if (activeTile && timerDefaultSeconds > 0) {
        addExtraTime(20);
      } else {
        bonusTimerSeconds += 20;
        showToast(`${team.name} dodaje +20s za sljedeće pitanje!`);
      }
      renderTeams();
      return;
    }

    // Instant power-ups (hint, steal)
    pu.used = true;
    AudioFX.powerup();
    showToast(`${team.name} koristi: ${pu.label}!`);
    renderTeams();
  }

  function openTargetModal(sourceTeamIdx, puIdx, pu) {
    pendingTargetAction = { sourceTeamIdx, puIdx, pu };
    const titleEl = document.getElementById("target-modal-title");
    const descEl = document.getElementById("target-modal-desc");
    const listEl = document.getElementById("target-team-list");

    titleEl.innerHTML = `${iconSvg(pu.iconKey)} ${escapeHtml(pu.label)}`;
    descEl.textContent = `${teams[sourceTeamIdx].name}: Izaberi protivničku ekipu (${pu.desc})`;
    listEl.innerHTML = "";

    teams.forEach((t, idx) => {
      if (idx === sourceTeamIdx) return;
      const btn = document.createElement("button");
      btn.className = "btn btn-purple";
      btn.style.minWidth = "150px";
      btn.textContent = `${t.name} (${t.score})`;
      btn.onclick = () => executeTargetPowerup(idx);
      listEl.appendChild(btn);
    });

    document.getElementById("target-modal").classList.add("open");
  }

  function closeTargetModal() {
    pendingTargetAction = null;
    document.getElementById("target-modal").classList.remove("open");
  }

  function executeTargetPowerup(targetIdx) {
    if (!pendingTargetAction) return;
    const { sourceTeamIdx, puIdx, pu } = pendingTargetAction;
    const sourceTeam = teams[sourceTeamIdx];
    const targetTeam = teams[targetIdx];

    sourceTeam.powerups[puIdx].used = true;
    sourceTeam.powerups[puIdx].armed = false;

    // Check if target has an armed Shield
    const shieldPu = targetTeam.powerups.find(p => p.id === "shield" && p.armed && !p.used);
    if (shieldPu) {
      shieldPu.armed = false;
      shieldPu.used = true;
      AudioFX.powerup();
      showToast(`${targetTeam.name} blokira ${pu.label} pomoću Štita!`);
      closeTargetModal();
      renderTeams();
      return;
    }

    if (pu.id === "block") {
      targetTeam.blocked = true;
      AudioFX.wrong();
      showToast(`${targetTeam.name} je blokiran za sljedeći krug!`);
    } else if (pu.id === "tax") {
      targetTeam.score -= 100;
      AudioFX.wrong();
      showToast(`Porez! ${targetTeam.name} gubi -100 bodova!`);
    } else if (pu.id === "magnet") {
      targetTeam.score -= 100;
      sourceTeam.score += 100;
      AudioFX.powerup();
      showToast(`${sourceTeam.name} privlači 100 bodova od ${targetTeam.name}!`);
    }

    closeTargetModal();
    renderTeams();
  }

  // ---- Power-Up Roulette ----
  function giveRandomPowerupToSelected() {
    openRouletteForTeam(selectedTeamIndex);
  }

  function spinPowerupSlotForTeam(targetTeam) {
    const modal = document.getElementById("roulette-modal");
    const teamEl = document.getElementById("roulette-team-name");
    const slotEl = document.getElementById("roulette-slot");
    const iconEl = document.getElementById("roulette-icon");
    const titleEl = document.getElementById("roulette-title");
    const descEl = document.getElementById("roulette-desc");
    const closeBtn = document.getElementById("roulette-close-btn");

    teamEl.textContent = `Ekipa: ${targetTeam.name}`;
    slotEl.classList.remove("winner");
    closeBtn.disabled = true;
    modal.classList.add("open");

    rouletteSpinning = true;
    const winnerTemplate = TrueRNG.pick(POWERUP_POOL);
    const totalSteps = 18 + TrueRNG.randInt(6);
    let step = 0;

    function runStep() {
      const displayItem = step === totalSteps ? winnerTemplate : TrueRNG.pick(POWERUP_POOL);
      iconEl.innerHTML = iconSvg(displayItem.iconKey);
      titleEl.textContent = displayItem.name.toUpperCase();
      descEl.textContent = step === totalSteps ? displayItem.desc : "Nasumično izvlačenje moći u toku...";

      if (step < totalSteps) {
        AudioFX.rouletteTick();
        step++;
        const delay = 55 + Math.floor((step / totalSteps) * 165);
        setTimeout(runStep, delay);
      } else {
        slotEl.classList.add("winner");
        targetTeam.powerups.push(createPowerupInstance(winnerTemplate));
        AudioFX.powerup();
        rouletteSpinning = false;
        closeBtn.disabled = false;
        renderTeams();
        showToast(`${targetTeam.name} dobija: ${winnerTemplate.label}!`);
      }
    }

    runStep();
  }

  function openRouletteForTeam(teamIdx, event) {
    if (event) event.stopPropagation();
    if (rouletteSpinning || !teams[teamIdx]) return;
    spinPowerupSlotForTeam(teams[teamIdx]);
  }

  function openRandomTeamPowerupRoulette() {
    if (rouletteSpinning || !teams.length) return;

    const modal = document.getElementById("roulette-modal");
    const teamEl = document.getElementById("roulette-team-name");
    const slotEl = document.getElementById("roulette-slot");
    const iconEl = document.getElementById("roulette-icon");
    const titleEl = document.getElementById("roulette-title");
    const descEl = document.getElementById("roulette-desc");
    const closeBtn = document.getElementById("roulette-close-btn");

    slotEl.classList.remove("winner");
    iconEl.innerHTML = iconSvg("dice");
    titleEl.textContent = "IZVLAČENJE EKIPE...";
    descEl.textContent = "Prvo biramo ekipu koja dobija moć.";
    closeBtn.disabled = true;
    modal.classList.add("open");

    rouletteSpinning = true;
    const winnerTeam = TrueRNG.pick(teams);
    const totalTeamSteps = 14 + TrueRNG.randInt(5);
    let step = 0;

    function runTeamStep() {
      const displayTeam = step === totalTeamSteps ? winnerTeam : TrueRNG.pick(teams);
      teamEl.textContent = `Ekipa: ${displayTeam.name}`;

      if (step < totalTeamSteps) {
        AudioFX.rouletteTick();
        step++;
        const delay = 60 + Math.floor((step / totalTeamSteps) * 160);
        setTimeout(runTeamStep, delay);
      } else {
        AudioFX.powerup();
        titleEl.textContent = winnerTeam.name.toUpperCase();
        descEl.textContent = "Ekipa izvučena! Slijedi izvlačenje moći...";
        setTimeout(() => {
          spinPowerupSlotForTeam(winnerTeam);
        }, 500);
      }
    }

    runTeamStep();
  }

  // ---- Opening Power-Up Roll & Scheduled Event Queue ----
  function clearOpeningRollTimers() {
    openingRollTimers.forEach(id => {
      clearTimeout(id);
      clearInterval(id);
    });
    openingRollTimers = [];
  }

  function startOpeningPowerupRoll(puCount) {
    clearOpeningRollTimers();
    openingRollTargets = teams.map(() => TrueRNG.pickMultiple(POWERUP_POOL, puCount, false));
    openingRollActive = true;

    const grid = document.getElementById("opening-roll-grid");
    const skipBtn = document.getElementById("opening-roll-skip-btn");
    const doneBtn = document.getElementById("opening-roll-done-btn");
    if (!grid) return;

    grid.innerHTML = "";
    const slotEls = [];

    teams.forEach((team, tIdx) => {
      const row = document.createElement("div");
      row.className = "opening-team-row";
      row.innerHTML = `<div class="opening-team-title">${escapeHtml(team.name)}</div>`;
      const slotsRow = document.createElement("div");
      slotsRow.className = "opening-slots-row";

      slotEls[tIdx] = [];
      for (let sIdx = 0; sIdx < puCount; sIdx++) {
        const card = document.createElement("div");
        card.className = "opening-slot-card rolling";
        const initItem = TrueRNG.pick(POWERUP_POOL);
        card.innerHTML = `${iconSvg(initItem.iconKey)} <span>${escapeHtml(initItem.name)}</span>`;
        card.dataset.locked = "0";
        slotsRow.appendChild(card);
        slotEls[tIdx].push(card);
      }

      row.appendChild(slotsRow);
      grid.appendChild(row);
    });

    if (skipBtn) skipBtn.disabled = false;
    if (doneBtn) doneBtn.disabled = true;
    document.getElementById("opening-roll-modal").classList.add("open");

    const spinInterval = setInterval(() => {
      if (!openingRollActive) return;
      let anyRolling = false;
      slotEls.forEach(rowCards => {
        rowCards.forEach(card => {
          if (card.dataset.locked !== "1") {
            anyRolling = true;
            const randItem = TrueRNG.pick(POWERUP_POOL);
            card.innerHTML = `${iconSvg(randItem.iconKey)} <span>${escapeHtml(randItem.name)}</span>`;
          }
        });
      });
      if (anyRolling) AudioFX.rouletteTick();
    }, 85);
    openingRollTimers.push(spinInterval);

    let stepOrder = 0;
    const totalSlots = teams.length * puCount;
    for (let sIdx = 0; sIdx < puCount; sIdx++) {
      for (let tIdx = 0; tIdx < teams.length; tIdx++) {
        const delay = 420 + stepOrder * 220;
        const lockTimer = setTimeout(() => {
          const card = slotEls[tIdx][sIdx];
          const targetPu = openingRollTargets[tIdx][sIdx];
          if (card && targetPu) {
            card.dataset.locked = "1";
            card.className = "opening-slot-card locked";
            card.innerHTML = `${iconSvg(targetPu.iconKey)} <span>${escapeHtml(targetPu.name)}</span>`;
            AudioFX.powerup();
          }
          if (sIdx === puCount - 1 && tIdx === teams.length - 1) {
            openingRollActive = false;
            clearOpeningRollTimers();
            if (skipBtn) skipBtn.disabled = true;
            if (doneBtn) doneBtn.disabled = false;
          }
        }, delay);
        openingRollTimers.push(lockTimer);
        stepOrder++;
      }
    }
    if (totalSlots === 0) finishOpeningRollNow();
  }

  function finishOpeningRollNow() {
    clearOpeningRollTimers();
    openingRollActive = false;
    const grid = document.getElementById("opening-roll-grid");
    if (grid) {
      const teamRows = grid.querySelectorAll(".opening-team-row");
      teamRows.forEach((row, tIdx) => {
        const cards = row.querySelectorAll(".opening-slot-card");
        cards.forEach((card, sIdx) => {
          const targetPu = openingRollTargets[tIdx] && openingRollTargets[tIdx][sIdx];
          if (targetPu) {
            card.dataset.locked = "1";
            card.className = "opening-slot-card locked";
            card.innerHTML = `${iconSvg(targetPu.iconKey)} <span>${escapeHtml(targetPu.name)}</span>`;
          }
        });
      });
    }
    const skipBtn = document.getElementById("opening-roll-skip-btn");
    const doneBtn = document.getElementById("opening-roll-done-btn");
    if (skipBtn) skipBtn.disabled = true;
    if (doneBtn) doneBtn.disabled = false;
    AudioFX.powerup();
  }

  function closeOpeningRollModal() {
    if (openingRollActive) finishOpeningRollNow();
    teams.forEach((team, tIdx) => {
      const rolled = openingRollTargets[tIdx] || [];
      team.powerups = rolled.map(createPowerupInstance);
    });
    document.getElementById("opening-roll-modal").classList.remove("open");
    renderTeams();
    showToast("Početne moći su podijeljene!");
  }

  function updatePowerupCountdownUI() {
    const pill = document.getElementById("powerup-countdown-pill");
    if (!pill) return;
    const rem = 5 - (correctAnswersCount % 5);
    pill.innerHTML = `${iconSvg("gift")} MOĆ: ${rem}`;
  }

  function updateCurseCountdownUI() {
    const pill = document.getElementById("curse-countdown-pill");
    if (!pill) return;
    const rem = 5 - (questionsCompletedCount % 5);
    pill.innerHTML = `${iconSvg("skull")} KLETVA: ${rem}`;
  }

  function processNextQueuedEvent() {
    if (pendingEventQueue.length === 0) return;
    const busyIds = ["opening-roll-modal", "roulette-modal", "bet-offer-modal", "bet-roulette-modal", "curse-draw-modal"];
    if (busyIds.some(id => document.getElementById(id)?.classList.contains("open"))) {
      return;
    }
    const nextEvent = pendingEventQueue.shift();
    if (nextEvent === "powerup") {
      openRandomTeamPowerupRoulette();
    } else if (nextEvent === "rulet") {
      triggerScheduledBetRouletteOffer();
    } else if (nextEvent === "curse_draw") {
      triggerScheduledCurseDraw();
    }
  }

  function triggerScheduledCurseDraw() {
    if (curseDrawSpinning || !teams.length) return;

    const modal = document.getElementById("curse-draw-modal");
    const slotEl = document.getElementById("curse-draw-slot");
    const iconEl = document.getElementById("curse-draw-icon");
    const teamEl = document.getElementById("curse-draw-team-name");
    const descEl = document.getElementById("curse-draw-desc");
    const closeBtn = document.getElementById("curse-draw-close-btn");

    slotEl.classList.remove("winner");
    iconEl.innerHTML = iconSvg("skull");
    closeBtn.disabled = true;
    modal.classList.add("open");

    curseDrawSpinning = true;
    const chosenIdx = TrueRNG.randInt(teams.length);
    const totalSteps = 14 + TrueRNG.randInt(5);
    let step = 0;

    function runCurseStep() {
      const displayTeam = step === totalSteps ? teams[chosenIdx] : TrueRNG.pick(teams);
      teamEl.textContent = displayTeam.name.toUpperCase();

      if (step < totalSteps) {
        descEl.textContent = "Nasumično izvlačenje ekipe koja dobija PAŽNJU sljedeći krug...";
        AudioFX.rouletteTick();
        step++;
        const delay = 60 + Math.floor((step / totalSteps) * 140);
        setTimeout(runCurseStep, delay);
      } else {
        curseDrawSpinning = false;
        teams[chosenIdx].cursedNextRound = true;
        slotEl.classList.add("winner");
        AudioFX.cursed();
        closeBtn.disabled = false;
        descEl.textContent = `${teams[chosenIdx].name} dobija PAŽNJU (PROKLETO PITANJE) u svom sljedećem krugu!`;
        renderTeams();
        showToast(`PAŽNJA! ${teams[chosenIdx].name} ima prokleto pitanje u sljedećem krugu!`);
      }
    }

    runCurseStep();
  }

  function closeCurseDrawModal() {
    if (curseDrawSpinning) return;
    document.getElementById("curse-draw-modal").classList.remove("open");
    setTimeout(() => processNextQueuedEvent(), 220);
  }

  function closeRouletteModal() {
    if (rouletteSpinning) return;
    document.getElementById("roulette-modal").classList.remove("open");
    setTimeout(() => processNextQueuedEvent(), 220);
  }

  // ---- Board & Centered Theme Point-Picker Modal ----
  function renderBoard() {
    const board = document.getElementById("board");
    board.innerHTML = "";

    activeCategories.forEach((cat, cIdx) => {
      const totalRemaining = boardState[cIdx].reduce(
        (sum, tier) => sum + tier.usedItems.filter(u => !u).length,
        0
      );
      const totalQuestions = boardState[cIdx].reduce((sum, tier) => sum + tier.usedItems.length, 0);

      const col = document.createElement("div");
      col.className = `category-col ${totalRemaining === 0 ? "all-done" : ""}`;

      const header = document.createElement("button");
      header.type = "button";
      header.className = "category-header";
      header.disabled = totalRemaining === 0;
      header.innerHTML = `<span>${escapeHtml(cat.name)}</span><span class="cat-count">${totalRemaining}/${totalQuestions} ${iconSvg("arrow_right")}</span>`;
      if (totalRemaining > 0) {
        header.onclick = () => openThemePicker(cIdx);
      }
      col.appendChild(header);
      board.appendChild(col);
    });
  }

  function openThemePicker(cIdx) {
    const cat = activeCategories[cIdx];
    if (!cat) return;
    AudioFX.click();

    const totalRemaining = boardState[cIdx].reduce(
      (sum, tier) => sum + tier.usedItems.filter(u => !u).length,
      0
    );
    const totalQuestions = boardState[cIdx].reduce((sum, tier) => sum + tier.usedItems.length, 0);

    document.getElementById("tp-theme-name").textContent = cat.name.toUpperCase();
    document.getElementById("tp-remaining").textContent = `${totalRemaining} / ${totalQuestions} PREOSTALO`;

    const grid = document.getElementById("tp-points-grid");
    grid.innerHTML = "";

    cat.questions.forEach((qObj, qIdx) => {
      const state = boardState[cIdx][qIdx];
      const remaining = state.usedItems.filter(u => !u).length;
      const allUsed = remaining === 0;

      const card = document.createElement("button");
      card.type = "button";
      card.className = `theme-point-card ${allUsed ? "used" : ""}`;
      card.disabled = allUsed;
      card.innerHTML = allUsed
        ? `<span class="theme-point-val">${qObj.pts}</span><span>${iconSvg("check")}</span>`
        : `<span class="theme-point-val">${qObj.pts}</span><span class="theme-point-dots" aria-label="${remaining} preostalo">${'<span class="theme-point-dot"></span>'.repeat(remaining)}</span>`;

      if (!allUsed) {
        card.onclick = () => {
          closeThemePickerModal();
          openQuestion(cIdx, qIdx);
        };
      }
      grid.appendChild(card);
    });

    document.getElementById("theme-picker-modal").classList.add("open");
  }

  function closeThemePickerModal() {
    document.getElementById("theme-picker-modal").classList.remove("open");
  }

  // ---- Question Modal & Timer ----
  function openQuestion(cIdx, qIdx) {
    const cat = activeCategories[cIdx];
    const tier = cat.questions[qIdx];
    const state = boardState[cIdx][qIdx];
    const firstAvail = state.usedItems.findIndex(u => !u);
    const itemIdx = firstAvail >= 0 ? firstAvail : 0;
    const picked = tier.pool[itemIdx];

    const curTeam = teams[selectedTeamIndex];
    let isCursed = state.cursedItems[itemIdx];
    let curseNotice = null;

    if (curTeam.cursedNextRound) {
      isCursed = true;
      curTeam.cursedNextRound = false;
      curseNotice = `PAŽNJA! ${curTeam.name} aktivira prokleto pitanje iz izvlačenja!`;
    }

    if (pendingCurseFromTeam !== null && pendingCurseFromTeam !== selectedTeamIndex) {
      const attacker = teams[pendingCurseFromTeam];
      const cursePu = attacker ? attacker.powerups.find(p => p.id === "curse" && p.armed && !p.used) : null;
      if (cursePu) {
        cursePu.armed = false;
        cursePu.used = true;
      }
      pendingCurseFromTeam = null;

      const shieldPu = curTeam.powerups.find(p => p.id === "shield" && p.armed && !p.used);
      if (shieldPu) {
        shieldPu.armed = false;
        shieldPu.used = true;
        curseNotice = `${curTeam.name} blokira kletvu od ${attacker.name} pomoću Štita!`;
      } else {
        isCursed = true;
        curseNotice = `${attacker.name} baca kletvu na pitanje ekipe ${curTeam.name}!`;
      }
    }

    activeTile = {
      catIdx: cIdx,
      qIdx: qIdx,
      itemIdx: itemIdx,
      catName: cat.name,
      pts: tier.pts,
      q: picked.q,
      a: picked.a,
      cursed: isCursed
    };

    secondChanceUsedOnTile = false;
    syncArmedFlagsForTeam(curTeam);

    if (activeTile.cursed) {
      AudioFX.cursed();
    } else {
      AudioFX.openTile();
    }

    updateModalUI();
    document.getElementById("m-answer").classList.remove("visible");
    document.getElementById("question-modal").classList.add("open");
    startTimer();
    renderTeams();
    if (curseNotice) showToast(curseNotice);
  }

  function updateModalUI() {
    document.getElementById("m-cat").textContent = activeTile.catName.toUpperCase();
    document.getElementById("m-pts").textContent = `${activeTile.pts} BODOVA`;
    document.getElementById("m-question").textContent = activeTile.q;
    document.getElementById("m-answer").textContent = `Odgovor: ${activeTile.a}`;

    const modalBox = document.getElementById("modal-box");
    const cursedBadge = document.getElementById("m-cursed-badge");
    const cursedWarn = document.getElementById("cursed-warning");
    const cursedBtn = document.getElementById("toggle-cursed-btn");

    if (activeTile.cursed) {
      modalBox.classList.add("cursed-mode");
      cursedBadge.classList.remove("hidden");
      cursedWarn.classList.add("visible");
      cursedBtn.innerHTML = `${iconSvg("skull")} PROKLETO: DA`;
    } else {
      modalBox.classList.remove("cursed-mode");
      cursedBadge.classList.add("hidden");
      cursedWarn.classList.remove("visible");
      cursedBtn.innerHTML = `${iconSvg("skull")} PROKLETO: NE`;
    }

    const doubleBadge = document.getElementById("m-double-badge");
    if (tripleRiskActive) {
      doubleBadge.innerHTML = `${iconSvg("flame")} 3X RIZIK`;
      doubleBadge.classList.remove("hidden");
    } else if (doubleActive) {
      doubleBadge.innerHTML = `${iconSvg("bolt")} 2X DUPLO`;
      doubleBadge.classList.remove("hidden");
    } else {
      doubleBadge.classList.add("hidden");
    }

    document.getElementById("m-chance-badge").classList.toggle("hidden", !secondChanceActive);

    renderModalQuestionPicker();
    renderModalTeamPicker();
  }

  function renderModalQuestionPicker() {
    const qPicker = document.getElementById("modal-q-picker");
    const tier = activeCategories[activeTile.catIdx].questions[activeTile.qIdx];
    const state = boardState[activeTile.catIdx][activeTile.qIdx];
    qPicker.innerHTML = `<span>Izaberi pitanje:</span>`;

    tier.pool.forEach((item, idx) => {
      const isUsed = state.usedItems[idx];
      const btn = document.createElement("button");
      btn.className = `modal-team-btn ${idx === activeTile.itemIdx ? "selected" : ""}`;
      btn.innerHTML = isUsed ? `${iconSvg("check")} #${idx + 1}` : `Pitanje #${idx + 1}`;
      btn.disabled = isUsed;
      if (isUsed) btn.style.opacity = "0.4";
      btn.onclick = () => {
        AudioFX.click();
        activeTile.itemIdx = idx;
        activeTile.q = item.q;
        activeTile.a = item.a;
        activeTile.cursed = state.cursedItems[idx];
        document.getElementById("m-answer").classList.remove("visible");
        updateModalUI();
      };
      qPicker.appendChild(btn);
    });
  }

  function renderModalTeamPicker() {
    const picker = document.getElementById("modal-team-picker");
    picker.innerHTML = `<span>Odgovara ekipa:</span>`;
    teams.forEach((team, idx) => {
      const btn = document.createElement("button");
      btn.className = `modal-team-btn ${idx === selectedTeamIndex ? "selected" : ""}`;
      btn.textContent = team.name;
      btn.onclick = () => {
        AudioFX.click();
        selectedTeamIndex = idx;
        syncArmedFlagsForTeam(teams[idx]);
        updateModalUI();
        renderTeams();
      };
      picker.appendChild(btn);
    });
  }

  function startTimer() {
    stopTimer();
    const timerRow = document.getElementById("timer-row");
    if (timerDefaultSeconds <= 0) {
      timerRow.classList.add("hidden");
      return;
    }

    timerRow.classList.remove("hidden");
    timerSecondsLeft = timerDefaultSeconds + bonusTimerSeconds;
    bonusTimerSeconds = 0;
    timerRunning = true;
    updateTimerUI();

    timerInterval = setInterval(() => {
      if (!timerRunning) return;
      if (timerSecondsLeft > 0) {
        timerSecondsLeft--;
        updateTimerUI();
        if (timerSecondsLeft > 0 && timerSecondsLeft <= 5) {
          AudioFX.tick();
        }
        if (timerSecondsLeft === 0) {
          AudioFX.wrong();
          timerRunning = false;
          updateTimerUI();
          showToast("Vrijeme je isteklo!");
        }
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
  }

  function toggleTimerPause() {
    AudioFX.click();
    timerRunning = !timerRunning;
    updateTimerUI();
  }

  function addExtraTime(seconds) {
    AudioFX.powerup();
    timerSecondsLeft += seconds;
    timerRunning = true;
    updateTimerUI();
    showToast(`Dodano +${seconds}s!`);
  }

  function resetTimer() {
    AudioFX.click();
    startTimer();
  }

  function updateTimerUI() {
    const fill = document.getElementById("timer-bar-fill");
    const label = document.getElementById("timer-label");
    const pauseBtn = document.getElementById("timer-pause-btn");
    const total = Math.max(timerDefaultSeconds, timerSecondsLeft, 1);
    const pct = Math.max(0, Math.min(100, (timerSecondsLeft / total) * 100));

    fill.style.width = `${pct}%`;
    fill.classList.remove("warn", "danger");
    if (timerSecondsLeft <= 5) {
      fill.classList.add("danger");
    } else if (timerSecondsLeft <= 12) {
      fill.classList.add("warn");
    }
    label.textContent = `${timerSecondsLeft}s`;
    pauseBtn.innerHTML = timerRunning ? iconSvg("pause") : iconSvg("play");
  }

  function toggleCurrentCursed() {
    activeTile.cursed = !activeTile.cursed;
    boardState[activeTile.catIdx][activeTile.qIdx].cursedItems[activeTile.itemIdx] = activeTile.cursed;
    if (activeTile.cursed) AudioFX.cursed();
    else AudioFX.click();
    updateModalUI();
  }

  function revealAnswer() {
    AudioFX.click();
    document.getElementById("m-answer").classList.add("visible");
  }

  function swapQuestion() {
    if (!activeTile) return;
    const tier = activeCategories[activeTile.catIdx].questions[activeTile.qIdx];
    const state = boardState[activeTile.catIdx][activeTile.qIdx];
    const otherIndices = state.usedItems
      .map((used, i) => (!used && i !== activeTile.itemIdx ? i : -1))
      .filter(i => i >= 0);

    if (otherIndices.length > 0) {
      const pickedIdx = TrueRNG.pick(otherIndices);
      activeTile.itemIdx = pickedIdx;
      activeTile.q = tier.pool[pickedIdx].q;
      activeTile.a = tier.pool[pickedIdx].a;
      activeTile.cursed = state.cursedItems[pickedIdx];
    } else {
      const backup = BACKUP_QUESTIONS[backupIdx % BACKUP_QUESTIONS.length];
      backupIdx++;
      activeTile.q = backup.q;
      activeTile.a = backup.a;
      activeTile.cursed = false;
    }

    const curTeam = teams[selectedTeamIndex];
    if (curTeam) {
      const armedSwap = curTeam.powerups.find(p => p.id === "swap" && p.armed && !p.used);
      if (armedSwap) {
        armedSwap.armed = false;
        armedSwap.used = true;
      }
    }

    AudioFX.powerup();
    document.getElementById("m-answer").classList.remove("visible");
    updateModalUI();
    renderTeams();
    showToast("Pitanje zamijenjeno!");
  }

  function consumeArmedPowerups(team, ids) {
    team.powerups.forEach(p => {
      if (p.armed && !p.used && (!ids || ids.includes(p.id))) {
        p.armed = false;
        p.used = true;
      }
    });
  }

  function handleCorrect() {
    const team = teams[selectedTeamIndex];
    let multiplier = 1;
    if (tripleRiskActive) multiplier = 3;
    else if (doubleActive) multiplier = 2;

    const earned = activeTile.pts * multiplier;
    team.score += earned;
    consumeArmedPowerups(team, ["double", "triple_risk", "shield", "second_chance"]);
    correctAnswersCount++;
    updatePowerupCountdownUI();
    if (correctAnswersCount > 0 && correctAnswersCount % 5 === 0) {
      pendingEventQueue.push("powerup");
    }
    AudioFX.correct();
    showToast(`${team.name} osvaja +${earned} bodova!`);
    closeModal(true);
  }

  function handleWrong() {
    const team = teams[selectedTeamIndex];

    // Check Second Chance power-up first
    if (secondChanceActive && !secondChanceUsedOnTile) {
      secondChanceUsedOnTile = true;
      consumeArmedPowerups(team, ["second_chance"]);
      secondChanceActive = false;
      AudioFX.powerup();
      updateModalUI();
      renderTeams();
      showToast(`Druga šansa! ${team.name} može pokušati ponovo!`);
      return;
    }

    // Check Triple Risk penalty or Cursed penalty
    const hasPenalty = activeTile.cursed || tripleRiskActive;
    if (hasPenalty) {
      if (shieldActive && activeTile.cursed && !tripleRiskActive) {
        consumeArmedPowerups(team, ["shield", "double"]);
        AudioFX.powerup();
        showToast(`${team.name} se odbranio Štitom!`);
      } else {
        team.score -= activeTile.pts;
        consumeArmedPowerups(team, ["double", "triple_risk", "shield"]);
        AudioFX.wrong();
        const reason = tripleRiskActive ? "3x Rizik promašen!" : "Prokletstvo!";
        showToast(`${reason} ${team.name} gubi -${activeTile.pts} bodova!`);
      }
    } else {
      consumeArmedPowerups(team, ["double", "triple_risk"]);
      AudioFX.wrong();
      showToast(`Netačno! 0 bodova za ${team.name}.`);
    }

    syncArmedFlagsForTeam(team);
    updateModalUI();
    renderTeams();
  }

  function handleNoAnswer() {
    const team = teams[selectedTeamIndex];
    if (team) {
      consumeArmedPowerups(team, ["double", "triple_risk", "shield", "second_chance"]);
    }
    AudioFX.click();
    showToast("Niko nije znao odgovor. Pitanje je zatvoreno.");
    closeModal(true);
    nextTurn({ silent: true });
  }

  function closeModal(markUsed) {
    stopTimer();
    if (markUsed && activeTile) {
      boardState[activeTile.catIdx][activeTile.qIdx].usedItems[activeTile.itemIdx] = true;
      questionsCompletedCount++;
      updateRuletCountdownUI();
      updateCurseCountdownUI();
      if (questionsCompletedCount > 0 && questionsCompletedCount % 4 === 0) {
        pendingEventQueue.push("rulet");
      }
      if (questionsCompletedCount > 0 && questionsCompletedCount % 5 === 0) {
        pendingEventQueue.push("curse_draw");
      }
    }
    document.getElementById("question-modal").classList.remove("open");
    activeTile = null;
    doubleActive = false;
    tripleRiskActive = false;
    shieldActive = false;
    secondChanceActive = false;
    renderTeams();
    renderBoard();

    if (pendingEventQueue.length > 0) {
      setTimeout(() => processNextQueuedEvent(), 350);
    }
  }

  // ---- Settings Gear Dropdown & Ilahija Music ----
  function toggleSettingsMenu(event) {
    if (event) event.stopPropagation();
    AudioFX.click();
    const dropdown = document.getElementById("settings-dropdown");
    const gearBtn = document.getElementById("settings-gear-btn");
    if (!dropdown || !gearBtn) return;
    const isHidden = dropdown.classList.toggle("hidden");
    gearBtn.classList.toggle("open", !isHidden);
  }

  function closeSettingsMenu() {
    const dropdown = document.getElementById("settings-dropdown");
    const gearBtn = document.getElementById("settings-gear-btn");
    if (dropdown) dropdown.classList.add("hidden");
    if (gearBtn) gearBtn.classList.remove("open");
  }

  function toggleMusic() {
    if (!window.IlahijaPlayer) return;
    const isPlaying = IlahijaPlayer.toggle();
    updateMusicUI();
    showToast(isPlaying ? "Pozadinska ilahija pokrenuta." : "Pozadinska muzika pauzirana.");
  }

  function changeMusicTrack() {
    const select = document.getElementById("music-track-select");
    if (!select || !window.IlahijaPlayer) return;
    IlahijaPlayer.setTrack(select.value);
    updateMusicUI();
    showToast(`Melodija: ${select.options[select.selectedIndex].text}`);
  }

  function setMusicVolume() {
    const slider = document.getElementById("music-volume-slider");
    if (!slider || !window.IlahijaPlayer) return;
    const pct = parseInt(slider.value, 10) || 0;
    IlahijaPlayer.setVolume(pct / 100);
    updateMusicUI();
  }

  function loadCustomIlahijaFile(event) {
    const file = event && event.target && event.target.files ? event.target.files[0] : null;
    if (!file || !window.IlahijaPlayer) return;
    IlahijaPlayer.loadFile(file);
    updateMusicUI();
    showToast(`Učitana ilahija: ${file.name}`);
  }

  function updateMusicUI() {
    if (!window.IlahijaPlayer) return;
    const state = IlahijaPlayer.getState();
    const toggleBtn = document.getElementById("music-toggle-btn");
    const volVal = document.getElementById("music-volume-val");
    const slider = document.getElementById("music-volume-slider");
    const customLabel = document.getElementById("custom-track-label");

    if (toggleBtn) {
      toggleBtn.className = state.playing ? "btn btn-gold" : "btn btn-lime";
      toggleBtn.innerHTML = state.playing
        ? `${iconSvg("pause")} PAUZA`
        : `${iconSvg("play")} PUSTI`;
    }
    if (slider) slider.value = String(Math.round(state.volume * 100));
    if (volVal) volVal.textContent = `${Math.round(state.volume * 100)}%`;
    if (customLabel) {
      if (state.customFileName) {
        customLabel.textContent = `Aktivno: ${state.customFileName}`;
        customLabel.classList.remove("hidden");
      } else {
        customLabel.textContent = "";
        customLabel.classList.add("hidden");
      }
    }
  }

  // ---- Spotify Embed Connector ----
  function parseSpotifyEmbedUrl(raw) {
    if (!raw) return null;
    const str = String(raw).trim();
    const webMatch = str.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album|episode)\/([A-Za-z0-9]+)/i);
    if (webMatch) {
      return `https://open.spotify.com/embed/${webMatch[1].toLowerCase()}/${webMatch[2]}?utm_source=generator&theme=0`;
    }
    const uriMatch = str.match(/spotify:(track|playlist|album|episode):([A-Za-z0-9]+)/i);
    if (uriMatch) {
      return `https://open.spotify.com/embed/${uriMatch[1].toLowerCase()}/${uriMatch[2]}?utm_source=generator&theme=0`;
    }
    return null;
  }

  function applySpotifyEmbed(rawUrl, silent = false) {
    const embedUrl = parseSpotifyEmbedUrl(rawUrl);
    if (!embedUrl) {
      if (!silent) showToast("Unesi ispravan Spotify link (track, playlist ili album)!");
      return false;
    }

    const wrap = document.getElementById("spotify-embed-wrap");
    const frame = document.getElementById("spotify-embed-frame");
    const discBtn = document.getElementById("spotify-disconnect-btn");
    const input = document.getElementById("spotify-url-input");

    if (frame) frame.src = embedUrl;
    if (wrap) wrap.classList.remove("hidden");
    if (discBtn) discBtn.classList.remove("hidden");
    if (input) input.value = rawUrl;

    try {
      localStorage.setItem("medresa_kviz_spotify_url", rawUrl);
    } catch (e) {}

    if (window.IlahijaPlayer && IlahijaPlayer.playing) {
      IlahijaPlayer.stop(true);
      updateMusicUI();
    }

    if (!silent) {
      AudioFX.powerup();
      showToast("Spotify povezan! Pritisni Play na Spotify playeru.");
    }
    return true;
  }

  function connectSpotify() {
    const input = document.getElementById("spotify-url-input");
    const raw = input ? input.value.trim() : "";
    applySpotifyEmbed(raw, false);
  }

  function disconnectSpotify() {
    AudioFX.click();
    const wrap = document.getElementById("spotify-embed-wrap");
    const frame = document.getElementById("spotify-embed-frame");
    const discBtn = document.getElementById("spotify-disconnect-btn");
    const input = document.getElementById("spotify-url-input");

    if (frame) frame.removeAttribute("src");
    if (wrap) wrap.classList.add("hidden");
    if (discBtn) discBtn.classList.add("hidden");
    if (input) input.value = "";

    try {
      localStorage.removeItem("medresa_kviz_spotify_url");
    } catch (e) {}
    showToast("Spotify uklonjen.");
  }

  function restoreSpotifyFromStorage() {
    try {
      const saved = localStorage.getItem("medresa_kviz_spotify_url");
      if (saved) applySpotifyEmbed(saved, true);
    } catch (e) {}
  }

  // ---- Sound, Fullscreen & Podium ----
  function toggleSound() {
    AudioFX.enabled = !AudioFX.enabled;
    updateSoundButton();
    if (AudioFX.enabled) AudioFX.click();
  }

  function updateSoundButton() {
    const btn = document.getElementById("sound-btn");
    if (btn) {
      btn.innerHTML = AudioFX.enabled
        ? `${iconSvg("sound_on")} ZVUK`
        : `${iconSvg("sound_off")} TIHO`;
    }
  }

  function toggleFullscreen() {
    AudioFX.click();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function showPodium() {
    AudioFX.victory();
    const sorted = teams.slice().sort((a, b) => b.score - a.score);
    const list = document.getElementById("podium-list");
    list.innerHTML = "";

    const medalKeys = ["medal_1", "medal_2", "medal_3"];
    sorted.forEach((t, idx) => {
      const row = document.createElement("div");
      row.className = `podium-row rank-${idx + 1}`;
      const badge = medalKeys[idx] ? iconSvg(medalKeys[idx]) : `#${idx + 1}`;
      row.innerHTML = `<span>${badge} ${escapeHtml(t.name)}</span><span class="podium-score">${t.score}</span>`;
      list.appendChild(row);
    });

    document.getElementById("podium-modal").classList.add("open");
    spawnConfetti();
  }

  function closePodium() {
    document.getElementById("podium-modal").classList.remove("open");
  }

  // ---- Scheduled Points Bet Roulette (Every 4 Questions) ----
  function updateRuletCountdownUI() {
    const pill = document.getElementById("rulet-countdown-pill");
    if (!pill) return;
    const rem = 4 - (questionsCompletedCount % 4);
    pill.innerHTML = `${iconSvg("coin")} RULET: ${rem}`;
  }

  function triggerScheduledBetRouletteOffer() {
    if (betOfferSpinning || betSpinning || !teams.length) return;

    const modal = document.getElementById("bet-offer-modal");
    const slotEl = document.getElementById("bet-offer-slot");
    const iconEl = document.getElementById("bet-offer-icon");
    const teamEl = document.getElementById("bet-offer-team-name");
    const descEl = document.getElementById("bet-offer-desc");
    const acceptBtn = document.getElementById("bet-offer-accept-btn");
    const declineBtn = document.getElementById("bet-offer-decline-btn");

    slotEl.classList.remove("winner");
    iconEl.innerHTML = iconSvg("dice");
    acceptBtn.disabled = true;
    declineBtn.disabled = true;
    modal.classList.add("open");

    betOfferSpinning = true;
    const eligibleIndices = teams.map((t, i) => (t.score > 0 ? i : -1)).filter(i => i >= 0);
    const chosenIdx = eligibleIndices.length > 0
      ? TrueRNG.pick(eligibleIndices)
      : TrueRNG.randInt(teams.length);
    const totalSteps = 12 + TrueRNG.randInt(4);
    let step = 0;

    function runOfferStep() {
      const displayTeam = step === totalSteps ? teams[chosenIdx] : TrueRNG.pick(teams);
      teamEl.textContent = displayTeam.name.toUpperCase();

      if (step < totalSteps) {
        descEl.textContent = "Nasumično izvlačenje ekipe za izazov ruleta...";
        AudioFX.rouletteTick();
        step++;
        const delay = 60 + Math.floor((step / totalSteps) * 140);
        setTimeout(runOfferStep, delay);
      } else {
        betOfferSpinning = false;
        betTeamIndex = chosenIdx;
        slotEl.classList.add("winner");
        iconEl.innerHTML = iconSvg("coin");
        AudioFX.powerup();

        const chosenTeam = teams[chosenIdx];
        acceptBtn.disabled = false;
        declineBtn.disabled = false;
        if (chosenTeam.score > 0) {
          descEl.textContent = `${chosenTeam.name} (${chosenTeam.score} bodova) — želite li uložiti bodove na Ruletu?`;
        } else {
          descEl.textContent = `${chosenTeam.name} (${chosenTeam.score} bodova) — možete uložiti do 100 bonus rizik bodova (može u minus)!`;
        }
      }
    }

    runOfferStep();
  }

  function acceptBetOffer() {
    if (betOfferSpinning) return;
    document.getElementById("bet-offer-modal").classList.remove("open");
    betSpinCompletedForOffer = false;
    openBetRoulette(betTeamIndex);
  }

  function declineBetOffer() {
    if (betOfferSpinning) return;
    AudioFX.click();
    document.getElementById("bet-offer-modal").classList.remove("open");
    const team = teams[betTeamIndex];
    if (team) showToast(`${team.name} preskače rulet.`);
    setTimeout(() => processNextQueuedEvent(), 220);
  }

  function openBetRoulette(teamIdx, event) {
    if (event) event.stopPropagation();
    if (betSpinning) return;
    if (!teams.length) return;

    AudioFX.click();
    betTeamIndex = typeof teamIdx === "number" ? teamIdx : selectedTeamIndex;
    if (betTeamIndex < 0 || betTeamIndex >= teams.length) betTeamIndex = 0;
    if (!pfSession) pfSession = ProvablyFair.createSession("kursumlija1537");

    renderBetTeamPicker();
    syncBetInputForTeam();
    renderPfPanel();

    const resultBox = document.getElementById("bet-result-box");
    resultBox.className = "bet-result-box";
    const team = teams[betTeamIndex];
    resultBox.textContent = team.score > 0
      ? "Odaberi ulog i zavrti rulet za +ulog ili -ulog (1 vrtnja)!"
      : "Odaberi bonus rizik ulog (do 100) i zavrti rulet!";

    document.getElementById("bet-roulette-modal").classList.add("open");
  }

  function togglePfPanel() {
    AudioFX.click();
    const panel = document.getElementById("pf-panel");
    if (!panel) return;
    panel.classList.toggle("hidden");
    renderPfPanel();
  }

  function updatePfClientSeed() {
    if (!pfSession || betSpinning) return;
    const input = document.getElementById("pf-client-seed");
    if (input) {
      pfSession.clientSeed = input.value.trim() || "kursumlija1537";
    }
  }

  function renderPfPanel() {
    if (!pfSession) return;
    const hashEl = document.getElementById("pf-server-hash");
    const seedInput = document.getElementById("pf-client-seed");
    const nonceEl = document.getElementById("pf-nonce");
    const logEl = document.getElementById("pf-verify-log");
    const rotateBtn = document.getElementById("pf-rotate-btn");

    if (hashEl) {
      hashEl.textContent = `${pfSession.serverSeedHash.slice(0, 20)}...${pfSession.serverSeedHash.slice(-8)}`;
      hashEl.title = pfSession.serverSeedHash;
    }
    if (seedInput && document.activeElement !== seedInput) {
      seedInput.value = pfSession.clientSeed;
    }
    if (seedInput) seedInput.disabled = betSpinning;
    if (rotateBtn) rotateBtn.disabled = betSpinning;
    if (nonceEl) nonceEl.textContent = String(pfSession.nonce);

    if (logEl && !logEl.dataset.locked) {
      if (pfLastSpin) {
        logEl.className = "pf-status ok";
        logEl.textContent = `HMAC: ${pfLastSpin.hmacHex.slice(0, 16)}... | Float: ${pfLastSpin.floatVal.toFixed(6)} | Polje #${pfLastSpin.index} (${pfLastSpin.isWin ? "+" : "-"})`;
      } else {
        logEl.className = "pf-status";
        logEl.textContent = "HMAC-SHA256 (serverSeed, clientSeed:nonce:0) zaključan prije vrtnje.";
      }
    }
  }

  function rotateProvablyFairSeed() {
    if (betSpinning || !pfSession) return;
    AudioFX.powerup();

    const oldSeed = pfSession.serverSeed;
    const oldHash = pfSession.serverSeedHash;
    const logEl = document.getElementById("pf-verify-log");

    let msg = `Stari Server Seed otkriven: ${oldSeed.slice(0, 16)}...`;
    if (pfLastSpin) {
      const check = ProvablyFair.verifySpin({
        serverSeed: oldSeed,
        serverSeedHash: oldHash,
        clientSeed: pfLastSpin.clientSeed,
        nonce: pfLastSpin.nonce,
        buckets: 8,
        expectedIndex: pfLastSpin.index
      });
      msg = check.valid
        ? `VERIFIKOVANO · POŠTENO! Seed ${oldSeed.slice(0, 14)}... odgovara SHA-256 hash-u i polju #${pfLastSpin.index}.`
        : "Greška pri provjeri seed-a!";
    }

    const currentClient = (document.getElementById("pf-client-seed")?.value || pfSession.clientSeed).trim() || "kursumlija1537";
    pfSession = ProvablyFair.createSession(currentClient);
    pfLastSpin = null;

    if (logEl) {
      logEl.dataset.locked = "1";
      logEl.className = "pf-status ok";
      logEl.textContent = msg;
      setTimeout(() => { delete logEl.dataset.locked; }, 50);
    }
    renderPfPanel();
    showToast("Novi Server Seed generisan i zaključan!");
  }

  function renderBetTeamPicker() {
    const picker = document.getElementById("bet-team-picker");
    const team = teams[betTeamIndex];
    if (!picker || !team) return;
    picker.innerHTML = `<span>Izabrana ekipa:</span><span class="modal-team-btn selected">${escapeHtml(team.name)} (${team.score} bodova)</span>`;
  }

  function syncBetInputForTeam() {
    const team = teams[betTeamIndex];
    const input = document.getElementById("bet-amount-input");
    const spinBtn = document.getElementById("bet-spin-btn");
    const maxBet = team.score > 0 ? team.score : 100;
    input.max = String(maxBet);
    if (!betSpinCompletedForOffer) {
      input.value = String(Math.min(100, maxBet));
    }
    input.disabled = betSpinning || betSpinCompletedForOffer;
    spinBtn.disabled = betSpinning || betSpinCompletedForOffer;
  }

  function setBetPreset(mode) {
    if (betSpinning || betSpinCompletedForOffer) return;
    AudioFX.click();
    const team = teams[betTeamIndex];
    const maxBet = team.score > 0 ? team.score : 100;

    let val = 0;
    if (mode === "half") {
      val = Math.floor(maxBet / 2 / 10) * 10;
      if (val <= 0) val = Math.floor(maxBet / 2) || 1;
    } else if (mode === "all") {
      val = maxBet;
    } else {
      val = Math.min(Number(mode) || 0, maxBet);
    }

    document.getElementById("bet-amount-input").value = String(val);
  }

  function spinBetRoulette() {
    if (betSpinning || betSpinCompletedForOffer) return;
    const team = teams[betTeamIndex];
    const input = document.getElementById("bet-amount-input");
    const bet = parseInt(input.value, 10);
    const maxBet = team.score > 0 ? team.score : 100;

    if (!Number.isInteger(bet) || bet <= 0) {
      showToast("Unesi ispravan ulog veći od 0!");
      return;
    }
    if (bet > maxBet) {
      showToast(`${team.name} može uložiti najviše ${maxBet} bodova!`);
      return;
    }

    betSpinning = true;
    const spinBtn = document.getElementById("bet-spin-btn");
    const closeBtn = document.getElementById("bet-close-btn");
    const resultBox = document.getElementById("bet-result-box");
    const wheelSvg = document.getElementById("bet-wheel-svg");

    spinBtn.disabled = true;
    closeBtn.disabled = true;
    resultBox.className = "bet-result-box";
    resultBox.textContent = `${team.name} ulaže ${bet} bodova... Rulet se vrti!`;
    renderBetTeamPicker();

    // Provably Fair HMAC-SHA256 outcome using locked serverSeed + clientSeed + nonce
    if (!pfSession) pfSession = ProvablyFair.createSession("kursumlija1537");
    const seedInput = document.getElementById("pf-client-seed");
    if (seedInput) {
      pfSession.clientSeed = seedInput.value.trim() || "kursumlija1537";
    }
    const usedNonce = pfSession.nonce;
    const outcome = ProvablyFair.computeOutcome({
      serverSeed: pfSession.serverSeed,
      clientSeed: pfSession.clientSeed,
      nonce: usedNonce,
      buckets: 8
    });
    pfSession.nonce++;
    pfLastSpin = {
      ...outcome,
      clientSeed: pfSession.clientSeed,
      nonce: usedNonce
    };
    const sliceIdx = outcome.index;
    const isWin = outcome.isWin;
    renderPfPanel();

    // Slice i center is at (i * 45 + 22.5) deg clockwise from top;
    // rotate wheel clockwise so slice center lands at 0 deg under top pointer.
    const targetMod = (360 - (sliceIdx * 45 + 22.5)) % 360;
    const currentMod = ((betWheelRotation % 360) + 360) % 360;
    const deltaMod = (targetMod - currentMod + 360) % 360;
    betWheelRotation += 1800 + deltaMod;
    wheelSvg.style.transform = `rotate(${betWheelRotation}deg)`;

    const tickDelays = [120, 260, 430, 630, 870, 1150, 1480, 1860, 2300, 2780];
    tickDelays.forEach(ms => {
      setTimeout(() => {
        if (betSpinning) AudioFX.rouletteTick();
      }, ms);
    });

    setTimeout(() => {
      if (isWin) {
        team.score += bet;
        AudioFX.correct();
        resultBox.className = "bet-result-box win";
        resultBox.textContent = `DOBITAK! ${team.name} osvaja +${bet} bodova (ukupno: ${team.score})!`;
        showToast(`Rulet dobitak! ${team.name} +${bet} bodova!`);
      } else {
        team.score -= bet;
        AudioFX.wrong();
        resultBox.className = "bet-result-box lose";
        resultBox.textContent = `GUBITAK! ${team.name} gubi -${bet} bodova (ukupno: ${team.score}).`;
        showToast(`Rulet gubitak! ${team.name} -${bet} bodova.`);
      }

      betSpinning = false;
      betSpinCompletedForOffer = true;
      closeBtn.disabled = false;
      renderTeams();
      renderBetTeamPicker();
      syncBetInputForTeam();
      renderPfPanel();
    }, 3300);
  }

  function closeBetRoulette() {
    if (betSpinning) return;
    document.getElementById("bet-roulette-modal").classList.remove("open");
    setTimeout(() => processNextQueuedEvent(), 220);
  }

  function spawnConfetti() {
    const colors = ["#a6e22e", "#c490ff", "#fbbf24", "#2dd4bf", "#e11d48"];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${TrueRNG.randInt(100)}vw`;
      piece.style.backgroundColor = colors[TrueRNG.randInt(colors.length)];
      piece.style.animationDelay = `${(TrueRNG.randInt(50) / 100)}s`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 2900);
    }
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 3000);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  // Expose handlers to inline onclick attributes
  window.nextTip = nextTip;
  window.addTeamInput = addTeamInput;
  window.applyThemePreset = applyThemePreset;
  window.startGame = startGame;
  window.resetBoardKeepTeams = resetBoardKeepTeams;
  window.backToSetup = backToSetup;
  window.adjustScore = adjustScore;
  window.toggleBlock = toggleBlock;
  window.nextTurn = nextTurn;
  window.usePowerup = usePowerup;
  window.openRouletteForTeam = openRouletteForTeam;
  window.openRandomTeamPowerupRoulette = openRandomTeamPowerupRoulette;
  window.closeRouletteModal = closeRouletteModal;
  window.giveRandomPowerupToSelected = giveRandomPowerupToSelected;
  window.closeTargetModal = closeTargetModal;
  window.toggleTimerPause = toggleTimerPause;
  window.addExtraTime = addExtraTime;
  window.resetTimer = resetTimer;
  window.toggleCurrentCursed = toggleCurrentCursed;
  window.revealAnswer = revealAnswer;
  window.swapQuestion = swapQuestion;
  window.handleCorrect = handleCorrect;
  window.handleWrong = handleWrong;
  window.handleNoAnswer = handleNoAnswer;
  window.closeModal = closeModal;
  window.toggleSound = toggleSound;
  window.toggleFullscreen = toggleFullscreen;
  window.toggleSettingsMenu = toggleSettingsMenu;
  window.closeSettingsMenu = closeSettingsMenu;
  window.toggleMusic = toggleMusic;
  window.changeMusicTrack = changeMusicTrack;
  window.setMusicVolume = setMusicVolume;
  window.loadCustomIlahijaFile = loadCustomIlahijaFile;
  window.showPodium = showPodium;
  window.closePodium = closePodium;
  window.openBetRoulette = openBetRoulette;
  window.closeBetRoulette = closeBetRoulette;
  window.acceptBetOffer = acceptBetOffer;
  window.declineBetOffer = declineBetOffer;
  window.setBetPreset = setBetPreset;
  window.spinBetRoulette = spinBetRoulette;
  window.togglePfPanel = togglePfPanel;
  window.updatePfClientSeed = updatePfClientSeed;
  window.rotateProvablyFairSeed = rotateProvablyFairSeed;
  window.finishOpeningRollNow = finishOpeningRollNow;
  window.closeOpeningRollModal = closeOpeningRollModal;
  window.openThemePicker = openThemePicker;
  window.closeThemePickerModal = closeThemePickerModal;
  window.closeCurseDrawModal = closeCurseDrawModal;
  window.connectSpotify = connectSpotify;
  window.disconnectSpotify = disconnectSpotify;

  init();
})();