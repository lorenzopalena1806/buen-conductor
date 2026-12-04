(() => {
  "use strict";

  const DATA = window.QUIZ_DATA;
  if (!DATA || !Array.isArray(DATA.questions)) {
    alert("Error al cargar el banco de preguntas (questions.js).");
    return;
  }

  const STORAGE_HISTORY = "cba_buen_conductor_history_v1";
  const STORAGE_QSTATS = "cba_buen_conductor_qstats_v1";
  const STORAGE_META = "cba_buen_conductor_meta_v1";
  const RING_CIRCUMFERENCE = 2 * Math.PI * 58; // r=58 -> 364.4247

  // Extended categories including smart dynamic filters
  const EXTENDED_CATEGORIES = [
    ...DATA.categories.slice(0, 2), // all, images
    { id: "weak", name: "Mis puntos débiles", short: "Puntos débiles" },
    { id: "unseen", name: "Sin ver en este ciclo", short: "Sin repetir" },
    ...DATA.categories.slice(2),
  ];

  const CATEGORY_MAP = new Map(EXTENDED_CATEGORIES.map((c) => [c.id, c]));
  const QUESTION_BY_ID = new Map(DATA.questions.map((q) => [q.id, q]));

  // ========== STATE ==========
  const config = {
    category: "all",
    count: 30, // exact integer or "all"
    mode: "exam", // "exam" | "practice" | "survival"
    timeMinutes: 0, // 0 = unlimited
    passPercentage: 80,
    avoidRepeat: true,
    shuffleQuestions: true,
    shuffleOptions: false,
    onlyImages: false,
  };

  let session = null;
  let timerInterval = null;
  let modalConfirmHandler = null;
  let activeReviewFilter = "all";
  let activeSignalGroup = "all";
  let signalSearchQuery = "";

  // ========== DOM REFS ==========
  const views = {
    home: document.getElementById("viewHome"),
    quiz: document.getElementById("viewQuiz"),
    results: document.getElementById("viewResults"),
    signals: document.getElementById("viewSignals"),
    history: document.getElementById("viewHistory"),
  };

  const els = {
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    navHomeBtn: document.getElementById("navHomeBtn"),
    navSignalsBtn: document.getElementById("navSignalsBtn"),
    navHistoryBtn: document.getElementById("navHistoryBtn"),
    signalsCountBadge: document.getElementById("signalsCountBadge"),
    historyCountBadge: document.getElementById("historyCountBadge"),

    metaTotalQ: document.getElementById("metaTotalQ"),
    metaImgQ: document.getElementById("metaImgQ"),
    metaBestGrade: document.getElementById("metaBestGrade"),

    cycleProgressText: document.getElementById("cycleProgressText"),
    cycleBarFill: document.getElementById("cycleBarFill"),
    resetCycleBtn: document.getElementById("resetCycleBtn"),
    weakCountDisplay: document.getElementById("weakCountDisplay"),
    stripWeakBtn: document.getElementById("stripWeakBtn"),
    survivalBestDisplay: document.getElementById("survivalBestDisplay"),

    presetWeakCard: document.getElementById("presetWeakCard"),
    presetWeakTag: document.getElementById("presetWeakTag"),
    presetWeakDesc: document.getElementById("presetWeakDesc"),
    presetUnseenCard: document.getElementById("presetUnseenCard"),
    presetUnseenTag: document.getElementById("presetUnseenTag"),

    categoryPills: document.getElementById("categoryPills"),
    countChips: document.getElementById("countChips"),
    customStepper: document.querySelector(".custom-stepper"),
    countMinusBtn: document.getElementById("countMinusBtn"),
    countPlusBtn: document.getElementById("countPlusBtn"),
    customCountInput: document.getElementById("customCountInput"),
    modeSegmented: document.getElementById("modeSegmented"),
    timerChips: document.getElementById("timerChips"),
    passChips: document.getElementById("passChips"),
    avoidRepeatToggle: document.getElementById("avoidRepeatToggle"),
    shuffleQuestionsToggle: document.getElementById("shuffleQuestionsToggle"),
    shuffleOptionsToggle: document.getElementById("shuffleOptionsToggle"),
    onlyImagesToggle: document.getElementById("onlyImagesToggle"),
    availableCountPill: document.getElementById("availableCountPill"),
    configSummaryText: document.getElementById("configSummaryText"),
    startCustomBtn: document.getElementById("startCustomBtn"),

    quitQuizBtn: document.getElementById("quitQuizBtn"),
    quizModeBadge: document.getElementById("quizModeBadge"),
    quizProgressLabel: document.getElementById("quizProgressLabel"),
    quizProgressFill: document.getElementById("quizProgressFill"),
    survivalHud: document.getElementById("survivalHud"),
    survivalLivesDisplay: document.getElementById("survivalLivesDisplay"),
    survivalStreakDisplay: document.getElementById("survivalStreakDisplay"),
    quizTimerPill: document.getElementById("quizTimerPill"),
    quizTimerText: document.getElementById("quizTimerText"),
    finishQuizTopBtn: document.getElementById("finishQuizTopBtn"),

    qNumberBadge: document.getElementById("qNumberBadge"),
    qManualRef: document.getElementById("qManualRef"),
    qCategoryBadge: document.getElementById("qCategoryBadge"),
    qImageBadge: document.getElementById("qImageBadge"),
    qWeakBadge: document.getElementById("qWeakBadge"),
    flagQuestionBtn: document.getElementById("flagQuestionBtn"),
    flagBtnLabel: document.getElementById("flagBtnLabel"),
    questionText: document.getElementById("questionText"),
    questionMedia: document.getElementById("questionMedia"),
    questionMediaBtn: document.getElementById("questionMediaBtn"),
    questionImg: document.getElementById("questionImg"),
    optionsList: document.getElementById("optionsList"),
    feedbackBanner: document.getElementById("feedbackBanner"),
    prevQuestionBtn: document.getElementById("prevQuestionBtn"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),
    nextBtnText: document.getElementById("nextBtnText"),
    answeredCounter: document.getElementById("answeredCounter"),
    questionGrid: document.getElementById("questionGrid"),

    resultsHero: document.getElementById("resultsHero"),
    gradeRingCircle: document.getElementById("gradeRingCircle"),
    resGradeOutOf10: document.getElementById("resGradeOutOf10"),
    resStatusBadge: document.getElementById("resStatusBadge"),
    resPercentText: document.getElementById("resPercentText"),
    resHeadline: document.getElementById("resHeadline"),
    resSubline: document.getElementById("resSubline"),
    kpiCorrect: document.getElementById("kpiCorrect"),
    kpiWrong: document.getElementById("kpiWrong"),
    kpiSkipped: document.getElementById("kpiSkipped"),
    kpiThirdLabel: document.getElementById("kpiThirdLabel"),
    kpiTime: document.getElementById("kpiTime"),
    retryWrongBtn: document.getElementById("retryWrongBtn"),
    retryWrongLabel: document.getElementById("retryWrongLabel"),
    repeatQuizBtn: document.getElementById("repeatQuizBtn"),
    backToHomeBtn: document.getElementById("backToHomeBtn"),
    breakdownCard: document.getElementById("breakdownCard"),
    breakdownList: document.getElementById("breakdownList"),
    reviewFilters: document.getElementById("reviewFilters"),
    reviewList: document.getElementById("reviewList"),

    signalsQuizBtn: document.getElementById("signalsQuizBtn"),
    signalsSearchInput: document.getElementById("signalsSearchInput"),
    signalsFilters: document.getElementById("signalsFilters"),
    signalsGrid: document.getElementById("signalsGrid"),

    historyOverview: document.getElementById("historyOverview"),
    historyList: document.getElementById("historyList"),
    resetWeakHistoryBtn: document.getElementById("resetWeakHistoryBtn"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn"),
    historyNewQuizBtn: document.getElementById("historyNewQuizBtn"),

    confirmModal: document.getElementById("confirmModal"),
    confirmModalTitle: document.getElementById("confirmModalTitle"),
    confirmModalBody: document.getElementById("confirmModalBody"),
    cancelModalBtn: document.getElementById("cancelModalBtn"),
    confirmModalBtn: document.getElementById("confirmModalBtn"),

    lightboxModal: document.getElementById("lightboxModal"),
    lightboxCloseBtn: document.getElementById("lightboxCloseBtn"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxCaption: document.getElementById("lightboxCaption"),
  };

  // ========== PERSISTENCE (HISTORY, QSTATS, META) ==========
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }

  function loadHistory() {
    const arr = loadJSON(STORAGE_HISTORY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveHistory(list) {
    saveJSON(STORAGE_HISTORY, list.slice(0, 80));
  }

  function loadQStats() {
    const obj = loadJSON(STORAGE_QSTATS, {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }

  function saveQStats(stats) {
    saveJSON(STORAGE_QSTATS, stats);
  }

  function loadMeta() {
    const obj = loadJSON(STORAGE_META, { bestSurvivalStreak: 0 });
    return obj && typeof obj === "object" ? obj : { bestSurvivalStreak: 0 };
  }

  function saveMeta(meta) {
    saveJSON(STORAGE_META, meta);
  }

  function recordQuestionOutcome(qid, isCorrect) {
    const stats = loadQStats();
    const cur = stats[qid] || {
      seen: 0,
      correct: 0,
      wrong: 0,
      streak: 0,
      weak: false,
      inCurrentCycle: false,
    };

    cur.seen += 1;
    cur.inCurrentCycle = true;

    let graduated = false;
    if (isCorrect) {
      cur.correct += 1;
      cur.streak += 1;
      if (cur.weak && cur.streak >= 2) {
        cur.weak = false;
        graduated = true;
      }
    } else {
      cur.wrong += 1;
      cur.streak = 0;
      cur.weak = true;
    }

    stats[qid] = cur;
    saveQStats(stats);
    return { stats: cur, graduated };
  }

  function getWeakQuestionIds() {
    const stats = loadQStats();
    return DATA.questions
      .filter((q) => stats[q.id]?.weak)
      .sort((a, b) => (stats[b.id]?.wrong || 0) - (stats[a.id]?.wrong || 0))
      .map((q) => q.id);
  }

  function getSeenInCycleCount() {
    const stats = loadQStats();
    return DATA.questions.filter((q) => stats[q.id]?.inCurrentCycle).length;
  }

  function getUnseenInCycleQuestions(subset = DATA.questions) {
    const stats = loadQStats();
    return subset.filter((q) => !stats[q.id]?.inCurrentCycle);
  }

  function resetCurrentCycle(subsetIds = null) {
    const stats = loadQStats();
    const ids = subsetIds || DATA.questions.map((q) => q.id);
    ids.forEach((id) => {
      if (stats[id]) {
        stats[id].inCurrentCycle = false;
      }
    });
    saveQStats(stats);
  }

  function clearAllWeakFlags() {
    const stats = loadQStats();
    Object.keys(stats).forEach((k) => {
      if (stats[k]) {
        stats[k].weak = false;
      }
    });
    saveQStats(stats);
  }

  // ========== HELPERS ==========
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatGrade10(scoreRatio) {
    return (scoreRatio * 10).toFixed(1).replace(".", ",");
  }

  function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString("es-AR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  }

  function getFilteredPool(cfg) {
    const stats = loadQStats();
    return DATA.questions.filter((q) => {
      if (cfg.category === "images") return q.hasImage;
      if (cfg.category === "weak") return Boolean(stats[q.id]?.weak) && (!cfg.onlyImages || q.hasImage);
      if (cfg.category === "unseen") return !stats[q.id]?.inCurrentCycle && (!cfg.onlyImages || q.hasImage);
      const catMatch = cfg.category === "all" || q.category === cfg.category;
      return catMatch && (!cfg.onlyImages || q.hasImage);
    });
  }

  function getCategoryCount(catId, onlyImages = false) {
    return getFilteredPool({ category: catId, onlyImages }).length;
  }

  // Smart selector: Fisher-Yates without intra-quiz duplicates + prioritizes unseen questions across quizzes!
  function selectQuestionsSmart(pool, targetCount, cfg) {
    if (pool.length === 0) return [];
    const n = Math.min(targetCount, pool.length);

    const stats = loadQStats();
    const unseen = pool.filter((q) => !stats[q.id]?.inCurrentCycle);
    const seen = pool.filter((q) => stats[q.id]?.inCurrentCycle);

    // Special case: balanced images in standard exam preset when pool is full
    if (cfg.ensureMinImages && cfg.category === "all" && !cfg.onlyImages && n >= 10) {
      const pickPool = (arr, limit) => {
        const ord = cfg.shuffleQuestions ? shuffleArray(arr) : arr.slice();
        return ord.slice(0, limit);
      };

      const orderPriority = (sub) => {
        if (!cfg.avoidRepeat) {
          return cfg.shuffleQuestions ? shuffleArray(sub) : sub.slice();
        }
        const u = sub.filter((q) => !stats[q.id]?.inCurrentCycle);
        const s = sub.filter((q) => stats[q.id]?.inCurrentCycle);
        const uOrd = cfg.shuffleQuestions ? shuffleArray(u) : u;
        const sOrd = cfg.shuffleQuestions ? shuffleArray(s) : s;
        return uOrd.concat(sOrd);
      };

      const imgOrdered = orderPriority(pool.filter((q) => q.hasImage));
      const minImgs = Math.min(cfg.ensureMinImages, imgOrdered.length, n);
      const pickedImgs = imgOrdered.slice(0, minImgs);
      const pickedIds = new Set(pickedImgs.map((q) => q.id));

      const restPool = orderPriority(pool.filter((q) => !pickedIds.has(q.id)));
      const combined = pickedImgs.concat(restPool.slice(0, n - pickedImgs.length));
      return cfg.shuffleQuestions ? shuffleArray(combined) : combined;
    }

    if (!cfg.avoidRepeat) {
      const ordered = cfg.shuffleQuestions ? shuffleArray(pool) : pool.slice();
      return ordered.slice(0, n);
    }

    // If the entire pool has already been seen, start a fresh cycle for this pool
    if (unseen.length === 0 && seen.length > 0) {
      resetCurrentCycle(pool.map((q) => q.id));
      const fresh = cfg.shuffleQuestions ? shuffleArray(pool) : pool.slice();
      return fresh.slice(0, n);
    }

    // Prioritize unseen questions in current cycle first
    const unseenOrdered = cfg.shuffleQuestions ? shuffleArray(unseen) : unseen.slice();
    if (unseenOrdered.length >= n) {
      return unseenOrdered.slice(0, n);
    }

    // Take all remaining unseen first, then append non-duplicate seen questions (preserving unseen-first order in Survival)
    const picked = unseenOrdered.slice();
    const pickedIds = new Set(picked.map((q) => q.id));
    const remainingSeen = seen.filter((q) => !pickedIds.has(q.id));
    const seenOrdered = cfg.shuffleQuestions ? shuffleArray(remainingSeen) : remainingSeen.slice();

    const result = picked.concat(seenOrdered.slice(0, n - picked.length));
    return cfg.mode === "survival" ? result : cfg.shuffleQuestions ? shuffleArray(result) : result;
  }

  // ========== GLOBAL STATS & STRIP SYNC ==========
  function updateGlobalStats() {
    const history = loadHistory();
    const meta = loadMeta();
    const weakIds = getWeakQuestionIds();
    const seenCount = getSeenInCycleCount();
    const total = DATA.meta.totalQuestions;
    const unseenCount = total - seenCount;

    els.metaTotalQ.textContent = String(total);
    els.metaImgQ.textContent = String(DATA.meta.imageQuestions);
    els.signalsCountBadge.textContent = String(DATA.signals.length);

    if (history.length > 0) {
      els.historyCountBadge.textContent = String(history.length);
      els.historyCountBadge.classList.remove("hidden");
      const best = Math.max(...history.map((h) => h.grade10));
      els.metaBestGrade.textContent = `${best.toFixed(1).replace(".", ",")}/10`;
    } else {
      els.historyCountBadge.classList.add("hidden");
      els.metaBestGrade.textContent = "—";
    }

    // Progress strip
    els.cycleProgressText.textContent = `${seenCount} / ${total} preguntas vistas (${unseenCount} nuevas)`;
    els.cycleBarFill.style.width = `${Math.round((seenCount / total) * 100)}%`;
    els.resetCycleBtn.disabled = seenCount === 0;

    els.weakCountDisplay.textContent = String(weakIds.length);
    els.stripWeakBtn.classList.toggle("hidden", weakIds.length === 0);
    els.survivalBestDisplay.textContent = String(meta.bestSurvivalStreak || 0);

    // Preset dynamic badges
    els.presetWeakTag.textContent = `${weakIds.length} difícil${weakIds.length === 1 ? "" : "es"}`;
    els.presetWeakCard.classList.toggle("preset-muted", weakIds.length === 0);
    if (weakIds.length === 0) {
      els.presetWeakDesc.textContent =
        "Todavía no tenés errores acumulados. Hacé un simulacro y acá se guardarán automáticamente tus puntos débiles.";
    } else {
      els.presetWeakDesc.textContent = `Tenés ${weakIds.length} pregunta${weakIds.length === 1 ? "" : "s"} para reforzar. Salen de esta lista cuando las acertás 2 veces seguidas.`;
    }

    els.presetUnseenTag.textContent =
      unseenCount > 0 ? `${unseenCount} nueva${unseenCount === 1 ? "" : "s"}` : "Ciclo completo";

    renderCategoryPills();
    syncConfigUI();
  }

  // ========== VIEW NAVIGATION ==========
  function showView(name) {
    Object.entries(views).forEach(([k, el]) => {
      el.classList.toggle("active", k === name);
    });
    els.navHomeBtn.classList.toggle("active", name === "home" || name === "quiz" || name === "results");
    els.navSignalsBtn.classList.toggle("active", name === "signals");
    els.navHistoryBtn.classList.toggle("active", name === "history");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function guardLeaveActiveQuiz(onConfirm) {
    if (session && !session.finished && views.quiz.classList.contains("active")) {
      const answeredCount = session.answers.filter((a) => a !== null).length;
      if (answeredCount > 0) {
        openConfirmModal(
          "¿Salir del cuestionario en curso?",
          `Llevás ${answeredCount} de ${session.items.length} preguntas respondidas. Si salís ahora, perderás este intento sin calificar.`,
          "Salir sin guardar",
          () => {
            stopTimer();
            session = null;
            updateGlobalStats();
            onConfirm();
          }
        );
        return;
      }
      stopTimer();
      session = null;
    }
    onConfirm();
  }

  // ========== MODALS ==========
  function openConfirmModal(title, body, confirmLabel, onConfirm) {
    els.confirmModalTitle.textContent = title;
    els.confirmModalBody.textContent = body;
    els.confirmModalBtn.textContent = confirmLabel;
    modalConfirmHandler = onConfirm;
    els.confirmModal.classList.remove("hidden");
    els.confirmModalBtn.focus();
  }

  function closeConfirmModal() {
    els.confirmModal.classList.add("hidden");
    modalConfirmHandler = null;
  }

  function openLightbox(src, alt) {
    els.lightboxImg.src = src;
    els.lightboxImg.alt = alt || "Imagen de la pregunta";
    els.lightboxCaption.textContent = alt || "";
    els.lightboxModal.classList.remove("hidden");
  }

  function closeLightbox() {
    els.lightboxModal.classList.add("hidden");
    els.lightboxImg.src = "";
  }

  // ========== CONFIGURATOR UI ==========
  function renderCategoryPills() {
    els.categoryPills.innerHTML = "";
    EXTENDED_CATEGORIES.forEach((cat) => {
      const count = getCategoryCount(cat.id, false);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-pill${config.category === cat.id ? " active" : ""}`;
      btn.dataset.cat = cat.id;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(config.category === cat.id));
      btn.innerHTML = `<span>${cat.name}</span><span class="cat-pill-count">${count}</span>`;
      btn.addEventListener("click", () => {
        config.category = cat.id;
        if (cat.id === "images") {
          config.onlyImages = true;
        } else if (config.onlyImages && getCategoryCount(cat.id, true) === 0) {
          config.onlyImages = false;
        }
        syncConfigUI();
      });
      els.categoryPills.appendChild(btn);
    });
  }

  function syncConfigUI() {
    els.categoryPills.querySelectorAll(".cat-pill").forEach((b) => {
      const active = b.dataset.cat === config.category;
      b.classList.toggle("active", active);
      b.setAttribute("aria-checked", String(active));
    });

    const pool = getFilteredPool(config);
    const available = pool.length;
    els.availableCountPill.textContent = `${available} disponible${available === 1 ? "" : "s"}`;

    // Sync quick count chips + custom number stepper
    const countBtns = Array.from(els.countChips.querySelectorAll(".choice-chip"));
    countBtns.forEach((btn) => {
      const val = btn.dataset.count;
      if (val === "all") {
        btn.disabled = available === 0;
        btn.textContent = available > 0 ? `Todas (${available})` : "Todas";
      } else {
        const n = Number(val);
        btn.disabled = available < n;
      }
    });

    if (available > 0 && config.count !== "all" && config.count > available) {
      config.count = available;
    }

    const actualCount =
      available === 0 ? 0 : config.count === "all" ? available : Math.max(1, Math.min(config.count, available));

    let matchedQuickChip = false;
    countBtns.forEach((btn) => {
      const val = btn.dataset.count;
      const isSelected =
        (config.count === "all" && val === "all") ||
        (config.count !== "all" && val !== "all" && Number(val) === actualCount);
      if (isSelected) matchedQuickChip = true;
      btn.classList.toggle("active", isSelected);
    });

    // Update exact stepper input
    els.customCountInput.min = available > 0 ? "1" : "0";
    els.customCountInput.max = String(Math.max(1, available));
    els.customCountInput.value = String(actualCount);
    els.customCountInput.disabled = available === 0;
    els.countMinusBtn.disabled = available === 0 || actualCount <= 1;
    els.countPlusBtn.disabled = available === 0 || actualCount >= available;
    els.customStepper.classList.toggle("custom-active", available > 0 && !matchedQuickChip);

    // Sync mode buttons
    els.modeSegmented.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === config.mode);
    });

    // Sync timer & pass chips
    els.timerChips.querySelectorAll(".choice-chip").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.minutes) === config.timeMinutes);
    });
    els.passChips.querySelectorAll(".choice-chip").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.pass) === config.passPercentage);
    });

    // Toggles
    els.avoidRepeatToggle.checked = config.avoidRepeat;
    els.shuffleQuestionsToggle.checked = config.shuffleQuestions;
    els.shuffleOptionsToggle.checked = config.shuffleOptions;
    els.onlyImagesToggle.checked = config.onlyImages;

    const modeLabels = {
      exam: "Modo Examen",
      practice: "Modo Práctica",
      survival: "Supervivencia (3 vidas)",
    };
    const timerLabel = config.timeMinutes > 0 ? `${config.timeMinutes} min` : "Sin tiempo";
    const passGrade = (config.passPercentage / 10).toFixed(1).replace(".", ",");
    const repeatTag = config.avoidRepeat ? " · Sin repetir" : "";

    els.configSummaryText.textContent =
      actualCount > 0
        ? `${actualCount} pregunta${actualCount === 1 ? "" : "s"} · ${modeLabels[config.mode]} · ${timerLabel} · Aprueba ${passGrade}${repeatTag}`
        : "No hay preguntas disponibles para este filtro.";
    els.startCustomBtn.disabled = actualCount === 0;
  }

  // ========== START QUIZ ==========
  function buildSessionItems(selectedQuestions, shuffleOptions) {
    const letters = ["a", "b", "c", "d"];
    return selectedQuestions.map((q) => {
      const indexedOpts = q.options.map((opt, idx) => ({
        origIndex: idx,
        text: opt.text,
        image: opt.image || null,
      }));
      const finalOpts = shuffleOptions ? shuffleArray(indexedOpts) : indexedOpts;
      const displayOptions = finalOpts.map((opt, idx) => ({
        ...opt,
        displayLetter: letters[idx],
      }));
      const correctDisplayIndex = displayOptions.findIndex((o) => o.origIndex === q.correct);
      return {
        ...q,
        displayOptions,
        correctDisplayIndex,
      };
    });
  }

  function startQuiz(options) {
    stopTimer();
    const cfg = { ...options };
    let selected = [];

    if (Array.isArray(cfg.explicitQuestions) && cfg.explicitQuestions.length > 0) {
      selected = cfg.shuffleQuestions
        ? shuffleArray(cfg.explicitQuestions)
        : cfg.explicitQuestions.slice();
    } else {
      const pool = getFilteredPool(cfg);
      if (pool.length === 0) return;
      const targetCount = cfg.count === "all" ? pool.length : Math.max(1, Math.min(cfg.count, pool.length));
      selected = selectQuestionsSmart(pool, targetCount, cfg);
    }

    const items = buildSessionItems(selected, cfg.shuffleOptions);
    const isSurvival = cfg.mode === "survival";

    session = {
      config: cfg,
      title: cfg.title || CATEGORY_MAP.get(cfg.category)?.name || "Cuestionario",
      items,
      currentIndex: 0,
      answers: new Array(items.length).fill(null),
      graduatedMap: {}, // idx -> true if weak question just graduated!
      flags: new Set(),
      startedAt: Date.now(),
      elapsedSeconds: 0,
      timeLimitSeconds: (cfg.timeMinutes || 0) * 60,
      finished: false,
      // Survival specific
      livesLeft: isSurvival ? 3 : null,
      currentStreak: 0,
      maxStreak: 0,
      survivalGameOver: false,
    };

    const modeBadges = {
      exam: "Modo Examen",
      practice: "Modo Práctica",
      survival: "Supervivencia",
    };
    els.quizModeBadge.textContent = modeBadges[cfg.mode] || "Cuestionario";
    els.survivalHud.classList.toggle("hidden", !isSurvival);
    els.finishQuizTopBtn.textContent = isSurvival ? "Terminar" : "Entregar";
    els.quizTimerPill.classList.remove("timer-low");

    updateSurvivalHud();
    renderNavigatorGrid();
    renderCurrentQuestion();
    startTimer();
    showView("quiz");
  }

  function updateSurvivalHud() {
    if (!session || session.config.mode !== "survival") return;
    const filled = "♥".repeat(Math.max(0, session.livesLeft));
    const empty = "♡".repeat(Math.max(0, 3 - session.livesLeft));
    els.survivalLivesDisplay.textContent = filled + empty;
    els.survivalStreakDisplay.textContent = `Racha: ${session.currentStreak}`;
  }

  // ========== TIMER ==========
  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    timerInterval = setInterval(() => {
      if (!session || session.finished) {
        stopTimer();
        return;
      }
      session.elapsedSeconds = Math.floor((Date.now() - session.startedAt) / 1000);
      updateTimerDisplay();

      if (session.timeLimitSeconds > 0 && session.elapsedSeconds >= session.timeLimitSeconds) {
        stopTimer();
        finishQuiz(true);
      }
    }, 500);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    if (!session) return;
    if (session.timeLimitSeconds > 0) {
      const remaining = Math.max(0, session.timeLimitSeconds - session.elapsedSeconds);
      els.quizTimerText.textContent = formatTime(remaining);
      els.quizTimerPill.title = "Tiempo restante";
      els.quizTimerPill.classList.toggle("timer-low", remaining <= 60);
    } else {
      els.quizTimerText.textContent = formatTime(session.elapsedSeconds);
      els.quizTimerPill.title = "Tiempo transcurrido";
      els.quizTimerPill.classList.remove("timer-low");
    }
  }

  // ========== QUIZ RENDERING ==========
  function renderNavigatorGrid() {
    if (!session) return;
    els.questionGrid.innerHTML = "";
    session.items.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-cell";
      if (item.hasImage) btn.classList.add("has-img");
      btn.textContent = String(idx + 1);
      btn.title = `Ir a pregunta ${idx + 1}${item.hasImage ? " (con imagen)" : ""}`;
      btn.addEventListener("click", () => {
        if (session.config.mode === "survival" && session.survivalGameOver) return;
        session.currentIndex = idx;
        renderCurrentQuestion();
      });
      els.questionGrid.appendChild(btn);
    });
    updateNavigatorStates();
  }

  function updateNavigatorStates() {
    if (!session) return;
    const cells = els.questionGrid.querySelectorAll(".q-cell");
    const immediateMode = session.config.mode === "practice" || session.config.mode === "survival";
    let answered = 0;

    session.items.forEach((item, idx) => {
      const cell = cells[idx];
      if (!cell) return;
      const ans = session.answers[idx];
      if (ans !== null) answered++;

      cell.classList.toggle("current", idx === session.currentIndex);
      cell.classList.toggle("flagged", session.flags.has(idx));
      cell.classList.remove("answered", "practice-correct", "practice-wrong");

      if (ans !== null) {
        if (immediateMode) {
          cell.classList.add(ans === item.correctDisplayIndex ? "practice-correct" : "practice-wrong");
        } else {
          cell.classList.add("answered");
        }
      }
    });

    const total = session.items.length;
    els.answeredCounter.textContent = `${answered} / ${total}`;
    els.quizProgressLabel.textContent = `Pregunta ${session.currentIndex + 1} de ${total}`;
    const pct = total > 0 ? (answered / total) * 100 : 0;
    els.quizProgressFill.style.width = `${pct}%`;
  }

  function renderCurrentQuestion() {
    if (!session) return;
    const idx = session.currentIndex;
    const item = session.items[idx];
    const chosen = session.answers[idx];
    const isImmediate = session.config.mode === "practice" || session.config.mode === "survival";
    const isLocked = (isImmediate && chosen !== null) || session.survivalGameOver;
    const qStats = loadQStats()[item.id];

    // Metadata badges
    els.qNumberBadge.textContent = `Pregunta ${idx + 1}`;
    els.qManualRef.textContent = `Manual #${item.id}`;
    els.qCategoryBadge.textContent = CATEGORY_MAP.get(item.category)?.short || "General";
    els.qImageBadge.classList.toggle("hidden", !item.hasImage);
    els.qWeakBadge.classList.toggle("hidden", !qStats?.weak);

    // Flag state
    const isFlagged = session.flags.has(idx);
    els.flagQuestionBtn.classList.toggle("flagged", isFlagged);
    els.flagQuestionBtn.setAttribute("aria-pressed", String(isFlagged));
    els.flagBtnLabel.textContent = isFlagged ? "Marcada" : "Marcar";

    // Question text
    els.questionText.textContent = item.question;

    // Question media
    if (item.image) {
      els.questionMedia.classList.remove("hidden");
      els.questionMediaBtn.className = `media-frame kind-${item.image.kind}`;
      els.questionImg.src = item.image.src;
      els.questionImg.alt = item.image.alt;
      els.questionMediaBtn.onclick = () => openLightbox(item.image.src, item.image.alt);
    } else {
      els.questionMedia.classList.add("hidden");
      els.questionImg.src = "";
    }

    // Options
    const isImageOnlyOptions = item.displayOptions.every((o) => o.image && !o.text);
    els.optionsList.className = isImageOnlyOptions
      ? "options-list options-image-grid"
      : "options-list";
    els.optionsList.innerHTML = "";

    item.displayOptions.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(chosen === optIdx));
      if (isLocked) btn.disabled = true;

      let statusIcon = "";
      if (isImmediate && chosen !== null) {
        if (optIdx === item.correctDisplayIndex) {
          btn.classList.add("correct");
          statusIcon = `<span class="option-status-icon" style="color: var(--success)">✓</span>`;
        } else if (optIdx === chosen) {
          btn.classList.add("wrong");
          statusIcon = `<span class="option-status-icon" style="color: var(--danger)">✕</span>`;
        }
      } else if (chosen === optIdx) {
        btn.classList.add("selected");
      }

      const letterEl = document.createElement("span");
      letterEl.className = "option-letter";
      letterEl.textContent = opt.displayLetter.toUpperCase();

      const contentEl = document.createElement("span");
      contentEl.className = "option-content";

      if (opt.text) {
        const textSpan = document.createElement("span");
        textSpan.textContent = opt.text;
        contentEl.appendChild(textSpan);
      }

      if (opt.image) {
        const img = document.createElement("img");
        img.src = opt.image.src;
        img.alt = opt.image.alt;
        img.className = isImageOnlyOptions ? "option-card-img" : "option-inline-img";
        contentEl.appendChild(img);
      }

      btn.appendChild(letterEl);
      btn.appendChild(contentEl);
      if (statusIcon) btn.insertAdjacentHTML("beforeend", statusIcon);

      btn.addEventListener("click", () => selectOption(optIdx));
      els.optionsList.appendChild(btn);
    });

    // Immediate feedback + Explanation + Municipal Ordinance Reference (Practice & Survival)
    if (isImmediate && chosen !== null) {
      const isRight = chosen === item.correctDisplayIndex;
      const correctOpt = item.displayOptions[item.correctDisplayIndex];
      els.feedbackBanner.className = `feedback-banner ${isRight ? "fb-correct" : "fb-wrong"}`;

      let headHtml = "";
      if (isRight) {
        const gradNote = session.graduatedMap[idx]
          ? " · ¡Dominada! Salió de tus puntos débiles."
          : "";
        headHtml = `✓ ¡Correcto!${gradNote}`;
      } else {
        const cleanText = (correctOpt.text || "").replace(/\.+$/, "");
        const ansDesc = cleanText
          ? `opción ${correctOpt.displayLetter.toUpperCase()}) ${escapeHtml(cleanText)}`
          : `opción ${correctOpt.displayLetter.toUpperCase()})`;
        const gameOverNote = session.survivalGameOver ? " · ¡Te quedaste sin vidas!" : "";
        headHtml = `✕ Incorrecto. La respuesta correcta es la ${ansDesc}.${gameOverNote}`;
      }

      els.feedbackBanner.innerHTML = `
        <div class="fb-head">${headHtml}</div>
        <p class="fb-expl">${escapeHtml(item.explanation || "")}</p>
        ${item.law ? `<span class="law-badge">📜 ${escapeHtml(item.law)}</span>` : ""}
      `;
      els.feedbackBanner.classList.remove("hidden");
    } else {
      els.feedbackBanner.classList.add("hidden");
    }

    // Navigation buttons
    els.prevQuestionBtn.disabled = idx === 0 || session.survivalGameOver;
    const isLast = idx === session.items.length - 1;
    if (session.survivalGameOver) {
      els.nextBtnText.textContent = "Ver nota y resumen final";
    } else {
      els.nextBtnText.textContent = isLast ? "Finalizar y ver nota" : "Siguiente";
    }

    updateSurvivalHud();
    updateNavigatorStates();
  }

  function selectOption(optIdx) {
    if (!session || session.finished || session.survivalGameOver) return;
    const idx = session.currentIndex;
    const item = session.items[idx];
    const isImmediate = session.config.mode === "practice" || session.config.mode === "survival";

    if (isImmediate && session.answers[idx] !== null) return;

    session.answers[idx] = optIdx;

    if (isImmediate) {
      const isRight = optIdx === item.correctDisplayIndex;
      const { graduated } = recordQuestionOutcome(item.id, isRight);
      if (graduated) session.graduatedMap[idx] = true;

      if (session.config.mode === "survival") {
        if (isRight) {
          session.currentStreak += 1;
          if (session.currentStreak > session.maxStreak) {
            session.maxStreak = session.currentStreak;
          }
        } else {
          session.currentStreak = 0;
          session.livesLeft = Math.max(0, session.livesLeft - 1);
          if (session.livesLeft === 0) {
            session.survivalGameOver = true;
            stopTimer();
          }
        }
      }
    }

    renderCurrentQuestion();
  }

  function requestFinishQuiz() {
    if (!session || session.finished) return;

    if (session.config.mode === "survival") {
      const answeredCount = session.answers.filter((a) => a !== null).length;
      if (answeredCount === 0) {
        stopTimer();
        session = null;
        showView("home");
        return;
      }
      finishQuiz(false);
      return;
    }

    const unanswered = session.answers.filter((a) => a === null).length;
    const flagged = session.flags.size;
    const notes = [];
    if (unanswered > 0) {
      notes.push(`Tenés ${unanswered} pregunta${unanswered === 1 ? "" : "s"} sin responder.`);
    }
    if (flagged > 0) {
      notes.push(`Marcaste ${flagged} pregunta${flagged === 1 ? "" : "s"} para revisar.`);
    }

    if (notes.length > 0) {
      openConfirmModal(
        "¿Entregar el cuestionario?",
        `${notes.join(" ")} Las preguntas sin responder cuentan como incorrectas para tu nota final.`,
        "Entregar y ver nota",
        () => finishQuiz(false)
      );
    } else {
      finishQuiz(false);
    }
  }

  // ========== FINISH & GRADE ==========
  function finishQuiz(timedOut) {
    if (!session || session.finished) return;
    stopTimer();
    session.finished = true;
    session.timedOut = Boolean(timedOut);
    session.elapsedSeconds = Math.floor((Date.now() - session.startedAt) / 1000);

    const isSurvival = session.config.mode === "survival";

    // In Survival mode, trim review/scoring to questions actually answered
    if (isSurvival) {
      const answeredItems = [];
      const answeredVals = [];
      session.items.forEach((item, idx) => {
        if (session.answers[idx] !== null) {
          answeredItems.push(item);
          answeredVals.push(session.answers[idx]);
        }
      });
      if (answeredItems.length > 0) {
        session.items = answeredItems;
        session.answers = answeredVals;
      }

      // Save best survival streak
      const meta = loadMeta();
      if (session.maxStreak > (meta.bestSurvivalStreak || 0)) {
        meta.bestSurvivalStreak = session.maxStreak;
        saveMeta(meta);
      }
    } else if (session.config.mode === "exam") {
      // Record stats & cycle progress for all questions in exam mode
      session.items.forEach((item, idx) => {
        const ans = session.answers[idx];
        const isRight = ans !== null && ans === item.correctDisplayIndex;
        recordQuestionOutcome(item.id, isRight);
      });
    }

    const total = session.items.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    session.items.forEach((item, idx) => {
      const ans = session.answers[idx];
      if (ans === null) skipped++;
      else if (ans === item.correctDisplayIndex) correct++;
      else wrong++;
    });

    const ratio = total > 0 ? correct / total : 0;
    const pctExact = ratio * 100;
    const pctRounded = Math.round(pctExact);
    const grade10 = Number((ratio * 10).toFixed(1));
    const passed = pctExact >= session.config.passPercentage;

    session.result = {
      total,
      correct,
      wrong,
      skipped,
      ratio,
      pctRounded,
      grade10,
      passed,
    };

    const history = loadHistory();
    history.unshift({
      id: Date.now(),
      date: new Date().toISOString(),
      title: session.title,
      mode: session.config.mode,
      total,
      correct,
      wrong,
      skipped,
      pctRounded,
      grade10,
      passed,
      passPercentage: session.config.passPercentage,
      elapsedSeconds: session.elapsedSeconds,
      maxStreak: isSurvival ? session.maxStreak : undefined,
    });
    saveHistory(history);
    updateGlobalStats();

    renderResults();
    showView("results");
  }

  function renderResults() {
    const r = session.result;
    const isSurvival = session.config.mode === "survival";
    const passPct = session.config.passPercentage;
    const passGradeStr = (passPct / 10).toFixed(1).replace(".", ",");

    els.resultsHero.classList.remove("passed", "failed");
    els.resultsHero.classList.add(r.passed ? "passed" : "failed");

    els.resGradeOutOf10.textContent = formatGrade10(r.ratio);
    els.resStatusBadge.textContent = isSurvival
      ? `RACHA MÁX: ${session.maxStreak}`
      : r.passed
      ? "¡APROBADO!"
      : "DESAPROBADO";
    els.resPercentText.textContent = `${r.pctRounded}% de aciertos (${r.correct}/${r.total})`;

    if (isSurvival) {
      els.resHeadline.textContent = session.survivalGameOver
        ? `¡Fin de la partida! Alcanzaste una racha de ${session.maxStreak}`
        : `Partida completada · Racha máxima de ${session.maxStreak}`;
      els.resSubline.textContent = `Respondidas: ${r.total} preguntas · Récord histórico: ${loadMeta().bestSurvivalStreak || 0}.`;
    } else if (session.timedOut) {
      els.resHeadline.textContent = r.passed
        ? "¡Tiempo cumplido — Aprobaste!"
        : "Se agotó el tiempo del examen";
      els.resSubline.textContent = `Nota mínima configurada: ${passGradeStr} / 10 (${passPct}%).`;
    } else if (r.ratio === 1) {
      els.resHeadline.textContent = "¡Puntaje perfecto! Impecable";
      els.resSubline.textContent = `Nota mínima configurada: ${passGradeStr} / 10 (${passPct}%).`;
    } else if (r.passed) {
      els.resHeadline.textContent = "¡Muy buen trabajo! Aprobaste el cuestionario";
      els.resSubline.textContent = `Nota mínima configurada: ${passGradeStr} / 10 (${passPct}%).`;
    } else if (r.pctRounded >= passPct - 15) {
      els.resHeadline.textContent = "¡Estuviste muy cerca! Repasá las explicaciones abajo";
      els.resSubline.textContent = `Tus errores se guardaron en "Mis Puntos Débiles". Mínimo requerido: ${passGradeStr} / 10 (${passPct}%).`;
    } else {
      els.resHeadline.textContent = "Seguí practicando para afianzar las normas";
      els.resSubline.textContent = `Tus errores se guardaron en "Mis Puntos Débiles". Mínimo requerido: ${passGradeStr} / 10 (${passPct}%).`;
    }

    // Animate SVG grade ring
    els.gradeRingCircle.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    els.gradeRingCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.gradeRingCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - r.ratio));
      });
    });

    els.kpiCorrect.textContent = String(r.correct);
    els.kpiWrong.textContent = String(r.wrong);
    if (isSurvival) {
      els.kpiSkipped.textContent = String(session.maxStreak);
      els.kpiThirdLabel.textContent = "Racha máxima";
    } else {
      els.kpiSkipped.textContent = String(r.skipped);
      els.kpiThirdLabel.textContent = "Sin responder";
    }
    els.kpiTime.textContent = formatTime(session.elapsedSeconds);

    const missedQuestions = session.items
      .filter((item, idx) => session.answers[idx] !== item.correctDisplayIndex)
      .map((item) => QUESTION_BY_ID.get(item.id))
      .filter(Boolean);

    if (missedQuestions.length > 0) {
      els.retryWrongBtn.classList.remove("hidden");
      const retryText =
        r.skipped > 0 && r.wrong > 0
          ? `Practicar errores y sin responder (${missedQuestions.length})`
          : r.wrong === 0
          ? `Practicar sin responder (${missedQuestions.length})`
          : `Practicar errores (${missedQuestions.length})`;
      els.retryWrongLabel.textContent = retryText;
      els.retryWrongBtn.onclick = () => {
        startQuiz({
          ...session.config,
          title: `Repaso de errores (${missedQuestions.length})`,
          mode: "practice",
          timeMinutes: 0,
          shuffleQuestions: true,
          explicitQuestions: missedQuestions,
        });
      };
    } else {
      els.retryWrongBtn.classList.add("hidden");
    }

    renderBreakdown();
    activeReviewFilter = "all";
    renderReviewFilters();
    renderReviewList();
  }

  function renderBreakdown() {
    const groups = [];
    const imgIndices = session.items
      .map((item, idx) => (item.hasImage ? idx : -1))
      .filter((i) => i !== -1);

    if (imgIndices.length > 0) {
      const imgCorrect = imgIndices.filter(
        (i) => session.answers[i] === session.items[i].correctDisplayIndex
      ).length;
      groups.push({
        label: "Preguntas con imágenes y señales",
        correct: imgCorrect,
        total: imgIndices.length,
      });
    }

    const byCat = new Map();
    session.items.forEach((item, idx) => {
      if (!byCat.has(item.category)) byCat.set(item.category, { correct: 0, total: 0 });
      const stat = byCat.get(item.category);
      stat.total++;
      if (session.answers[idx] === item.correctDisplayIndex) stat.correct++;
    });

    byCat.forEach((stat, catId) => {
      groups.push({
        label: CATEGORY_MAP.get(catId)?.short || catId,
        correct: stat.correct,
        total: stat.total,
      });
    });

    if (groups.length <= 1) {
      els.breakdownCard.classList.add("hidden");
      return;
    }

    els.breakdownCard.classList.remove("hidden");
    els.breakdownList.innerHTML = "";
    groups.forEach((g) => {
      const pct = Math.round((g.correct / g.total) * 100);
      const cls = pct >= session.config.passPercentage ? "high" : pct < 60 ? "low" : "";
      const div = document.createElement("div");
      div.className = "bd-item";
      div.innerHTML = `
        <div class="bd-top">
          <span>${escapeHtml(g.label)}</span>
          <span>${g.correct}/${g.total} (${pct}%)</span>
        </div>
        <div class="bd-bar">
          <div class="bd-bar-fill ${cls}" style="width: ${pct}%"></div>
        </div>
      `;
      els.breakdownList.appendChild(div);
    });
  }

  function renderReviewFilters() {
    const r = session.result;
    const imgTotal = session.items.filter((q) => q.hasImage).length;
    const labels = {
      all: `Todas (${r.total})`,
      wrong: `Errores (${r.wrong})`,
      skipped: `Sin responder (${r.skipped})`,
      correct: `Correctas (${r.correct})`,
      images: `Con imágenes (${imgTotal})`,
    };

    els.reviewFilters.querySelectorAll(".filter-pill").forEach((btn) => {
      const f = btn.dataset.filter;
      btn.textContent = labels[f] || f;
      btn.classList.toggle("active", f === activeReviewFilter);
    });
  }

  function renderReviewList() {
    els.reviewList.innerHTML = "";
    const filtered = session.items
      .map((item, idx) => {
        const chosen = session.answers[idx];
        const status =
          chosen === null ? "skipped" : chosen === item.correctDisplayIndex ? "correct" : "wrong";
        return { item, idx, chosen, status };
      })
      .filter((row) => {
        if (activeReviewFilter === "all") return true;
        if (activeReviewFilter === "images") return row.item.hasImage;
        return row.status === activeReviewFilter;
      });

    if (filtered.length === 0) {
      els.reviewList.innerHTML = `
        <div class="empty-state">
          <h3>Sin preguntas en este filtro</h3>
          <p>No hay elementos que coincidan con la categoría seleccionada.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(({ item, idx, chosen, status }) => {
      const article = document.createElement("article");
      article.className = `review-item rev-${status}`;

      const verdictText =
        status === "correct"
          ? "✓ Correcta"
          : status === "wrong"
          ? "✕ Incorrecta"
          : "— Sin responder";
      const catShort = CATEGORY_MAP.get(item.category)?.short || "General";

      let mediaHtml = "";
      if (item.image) {
        mediaHtml = `
          <div class="rev-media">
            <img src="${item.image.src}" alt="${escapeHtml(item.image.alt)}" class="kind-${item.image.kind}" data-zoom-src="${item.image.src}" data-zoom-alt="${escapeHtml(item.image.alt)}" />
          </div>
        `;
      }

      const isImageGrid = item.displayOptions.every((o) => o.image && !o.text);
      const optsHtml = item.displayOptions
        .map((opt, optIdx) => {
          const isCorrect = optIdx === item.correctDisplayIndex;
          const isUserChoice = optIdx === chosen;
          let cls = "rev-opt";
          let tag = "";
          if (isCorrect) {
            cls += " is-correct";
            tag = isUserChoice ? "Tu respuesta · Correcta" : "Respuesta correcta";
          } else if (isUserChoice) {
            cls += " is-user-wrong";
            tag = "Tu respuesta";
          }

          const imgHtml = opt.image
            ? `<img src="${opt.image.src}" alt="${escapeHtml(opt.image.alt)}" />`
            : "";
          const txtHtml = opt.text ? `<span>${escapeHtml(opt.text)}</span>` : "";
          const tagHtml = tag ? `<span class="rev-opt-tag">${tag}</span>` : "";

          return `
            <div class="${cls}">
              <strong>${opt.displayLetter.toUpperCase()})</strong>
              ${txtHtml}
              ${imgHtml}
              ${tagHtml}
            </div>
          `;
        })
        .join("");

      const explHtml = item.explanation
        ? `
          <div class="rev-explanation">
            <div class="rev-explanation-title">Explicación y normativa</div>
            <p>${escapeHtml(item.explanation)}</p>
            ${item.law ? `<span class="law-badge">📜 ${escapeHtml(item.law)}</span>` : ""}
          </div>
        `
        : "";

      article.innerHTML = `
        <div class="rev-top">
          <div class="rev-badges">
            <span class="q-num-badge">#${idx + 1}</span>
            <span class="q-ref-badge">Manual #${item.id}</span>
            <span class="q-cat-badge">${escapeHtml(catShort)}</span>
            ${item.hasImage ? `<span class="q-img-badge">Con imagen</span>` : ""}
          </div>
          <span class="rev-verdict">${verdictText}</span>
        </div>
        <h3 class="rev-question">${escapeHtml(item.question)}</h3>
        ${mediaHtml}
        <div class="rev-options ${isImageGrid ? "rev-options-grid" : ""}">
          ${optsHtml}
        </div>
        ${explHtml}
      `;

      article.querySelectorAll("img[data-zoom-src]").forEach((imgEl) => {
        imgEl.addEventListener("click", () => {
          openLightbox(imgEl.dataset.zoomSrc, imgEl.dataset.zoomAlt);
        });
      });

      els.reviewList.appendChild(article);
    });
  }

  // ========== SIGNALS VISUAL GUIDE (OPCIÓN 5) ==========
  function renderSignalsGuide() {
    const signals = DATA.signals || [];
    const counts = {
      all: signals.length,
      reglamentarias: signals.filter((s) => s.group === "reglamentarias").length,
      preventivas: signals.filter((s) => s.group === "preventivas").length,
      informativas: signals.filter((s) => s.group === "informativas").length,
      situaciones: signals.filter((s) => s.group === "situaciones").length,
    };

    const filterTitles = {
      all: `Todas (${counts.all})`,
      reglamentarias: `Reglamentarias y Prohibitivas (${counts.reglamentarias})`,
      preventivas: `Preventivas (${counts.preventivas})`,
      informativas: `Informativas (${counts.informativas})`,
      situaciones: `Demarcación y Cruces (${counts.situaciones})`,
    };

    els.signalsFilters.querySelectorAll(".filter-pill").forEach((btn) => {
      const g = btn.dataset.group;
      btn.textContent = filterTitles[g] || g;
      btn.classList.toggle("active", g === activeSignalGroup);
    });

    const qNorm = normalizeText(signalSearchQuery.trim());
    const filtered = signals.filter((sig) => {
      const groupOk = activeSignalGroup === "all" || sig.group === activeSignalGroup;
      if (!groupOk) return false;
      if (!qNorm) return true;
      const hay = normalizeText(`${sig.name} ${sig.groupLabel} ${sig.meaning}`);
      return hay.includes(qNorm);
    });

    els.signalsGrid.innerHTML = "";
    if (filtered.length === 0) {
      els.signalsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No encontramos señales con "${escapeHtml(signalSearchQuery)}"</h3>
          <p>Probá con otra palabra clave como "velocidad", "estacionar", "camiones" o "PARE".</p>
        </div>
      `;
      return;
    }

    filtered.forEach((sig) => {
      const card = document.createElement("article");
      card.className = "signal-card";
      const qRefs = sig.questionIds.map((id) => `#${id}`).join(", ");
      const qCount = sig.questionIds.length;

      card.innerHTML = `
        <div class="signal-visual" data-zoom-src="${sig.image}" data-zoom-alt="${escapeHtml(sig.name)}" title="Clic para ampliar">
          <img src="${sig.image}" alt="${escapeHtml(sig.name)}" class="kind-${sig.kind}" />
        </div>
        <div class="signal-top">
          <h3 class="signal-name">${escapeHtml(sig.name)}</h3>
          <span class="sg-badge sg-${sig.group}">${escapeHtml(sig.groupLabel)}</span>
        </div>
        <p class="signal-meaning">${escapeHtml(sig.meaning)}</p>
        <div class="signal-footer">
          <span class="signal-refs">Manual ${qRefs}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-practice-signal="${sig.id}">
            Practicar (${qCount})
          </button>
        </div>
      `;

      const visual = card.querySelector(".signal-visual");
      visual.addEventListener("click", () => openLightbox(sig.image, `${sig.name} — ${sig.meaning}`));

      const pracBtn = card.querySelector("[data-practice-signal]");
      pracBtn.addEventListener("click", () => {
        const qs = sig.questionIds.map((id) => QUESTION_BY_ID.get(id)).filter(Boolean);
        if (qs.length === 0) return;
        startQuiz({
          title: `Señal: ${sig.name}`,
          category: "images",
          count: qs.length,
          mode: "practice",
          timeMinutes: 0,
          passPercentage: 80,
          avoidRepeat: false,
          shuffleQuestions: false,
          shuffleOptions: false,
          onlyImages: true,
          explicitQuestions: qs,
        });
      });

      els.signalsGrid.appendChild(card);
    });
  }

  // ========== HISTORY VIEW ==========
  function renderHistory() {
    const history = loadHistory();
    const weakCount = getWeakQuestionIds().length;
    els.clearHistoryBtn.disabled = history.length === 0;
    els.resetWeakHistoryBtn.disabled = weakCount === 0;
    els.resetWeakHistoryBtn.textContent = `Limpiar puntos débiles (${weakCount})`;

    if (history.length === 0) {
      els.historyOverview.innerHTML = "";
      els.historyList.innerHTML = `
        <div class="empty-state">
          <h3>Todavía no rendiste ningún cuestionario</h3>
          <p>Completá un simulacro, una práctica o el modo Supervivencia y tus notas aparecerán aquí.</p>
          <button type="button" class="btn btn-primary" id="emptyStartBtn">Empezar primer cuestionario</button>
        </div>
      `;
      const btn = document.getElementById("emptyStartBtn");
      if (btn) btn.addEventListener("click", () => showView("home"));
      return;
    }

    const avg = history.reduce((sum, h) => sum + h.grade10, 0) / history.length;
    const best = Math.max(...history.map((h) => h.grade10));
    const passedCount = history.filter((h) => h.passed).length;

    els.historyOverview.innerHTML = `
      <div class="hist-stat">
        <strong>${history.length}</strong>
        <span>Cuestionarios rendidos</span>
      </div>
      <div class="hist-stat">
        <strong style="color: var(--primary)">${avg.toFixed(1).replace(".", ",")}/10</strong>
        <span>Promedio general</span>
      </div>
      <div class="hist-stat">
        <strong style="color: var(--success)">${best.toFixed(1).replace(".", ",")}/10</strong>
        <span>Mejor nota</span>
      </div>
      <div class="hist-stat">
        <strong>${passedCount} / ${history.length}</strong>
        <span>Aprobados</span>
      </div>
    `;

    els.historyList.innerHTML = "";
    const modeMap = { exam: "Examen", practice: "Práctica", survival: "Supervivencia" };
    history.forEach((h) => {
      const row = document.createElement("div");
      row.className = "history-row";
      const modeLbl = modeMap[h.mode] || h.mode;
      const extraInfo =
        h.mode === "survival" && typeof h.maxStreak === "number"
          ? `Racha máx: ${h.maxStreak}`
          : `${h.passed ? "Aprobado" : "Desaprobado"} (mín. ${(h.passPercentage / 10).toFixed(1).replace(".", ",")})`;

      row.innerHTML = `
        <div class="history-main">
          <div class="history-grade ${h.passed ? "pass" : "fail"}">
            ${h.grade10.toFixed(1).replace(".", ",")}
          </div>
          <div>
            <div class="history-title">${escapeHtml(h.title)}</div>
            <div class="history-sub">${formatDate(h.date)} · ${modeLbl} · ${extraInfo}</div>
          </div>
        </div>
        <div class="history-right">
          <span>${h.correct}/${h.total} (${h.pctRounded}%)</span>
          <span>·</span>
          <span>${formatTime(h.elapsedSeconds)}</span>
        </div>
      `;
      els.historyList.appendChild(row);
    });
  }

  // ========== EVENT WIRING ==========
  function setExactCount(rawVal) {
    const available = getFilteredPool(config).length;
    if (available === 0) return;
    const n = parseInt(rawVal, 10);
    if (Number.isNaN(n)) return;
    config.count = Math.max(1, Math.min(n, available));
    syncConfigUI();
  }

  function startWeakPointsQuiz() {
    const weakIds = getWeakQuestionIds();
    if (weakIds.length === 0) {
      openConfirmModal(
        "Sin puntos débiles todavía",
        "Aún no tenés preguntas falladas guardadas. Cuando cometas un error en cualquier examen o práctica, se agregará automáticamente aquí para que puedas reforzarla.",
        "Iniciar Simulacro de Examen",
        () => {
          startQuiz({
            title: "Simulacro de Examen",
            category: "all",
            count: 30,
            mode: "exam",
            timeMinutes: 30,
            passPercentage: 80,
            avoidRepeat: true,
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: false,
            ensureMinImages: 5,
          });
        }
      );
      return;
    }
    const qs = weakIds.map((id) => QUESTION_BY_ID.get(id)).filter(Boolean);
    startQuiz({
      title: `Mis Puntos Débiles (${qs.length})`,
      category: "weak",
      count: "all",
      mode: "practice",
      timeMinutes: 0,
      passPercentage: 80,
      avoidRepeat: false,
      shuffleQuestions: true,
      shuffleOptions: false,
      onlyImages: false,
      explicitQuestions: qs,
    });
  }

  function initEvents() {
    // Top navigation
    els.brandHomeBtn.addEventListener("click", () =>
      guardLeaveActiveQuiz(() => {
        updateGlobalStats();
        showView("home");
      })
    );
    els.navHomeBtn.addEventListener("click", () =>
      guardLeaveActiveQuiz(() => {
        updateGlobalStats();
        showView("home");
      })
    );
    els.navSignalsBtn.addEventListener("click", () =>
      guardLeaveActiveQuiz(() => {
        renderSignalsGuide();
        showView("signals");
      })
    );
    els.navHistoryBtn.addEventListener("click", () =>
      guardLeaveActiveQuiz(() => {
        renderHistory();
        showView("history");
      })
    );

    // Cycle & weak strip buttons
    els.resetCycleBtn.addEventListener("click", () => {
      openConfirmModal(
        "¿Reiniciar ciclo sin repetición?",
        "Todas las 205 preguntas volverán a figurar como 'nuevas' para próximos cuestionarios. Tu historial de notas y puntos débiles NO se borrarán.",
        "Reiniciar ciclo",
        () => {
          resetCurrentCycle();
          updateGlobalStats();
        }
      );
    });

    els.stripWeakBtn.addEventListener("click", startWeakPointsQuiz);

    // Quick-start presets (6 modes)
    document.querySelectorAll(".preset-card[data-preset]").forEach((card) => {
      card.addEventListener("click", () => {
        const preset = card.dataset.preset;
        if (preset === "exam") {
          startQuiz({
            title: "Simulacro de Examen",
            category: "all",
            count: 30,
            mode: "exam",
            timeMinutes: 30,
            passPercentage: 80,
            avoidRepeat: true,
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: false,
            ensureMinImages: 5,
          });
        } else if (preset === "blitz") {
          startQuiz({
            title: "Examen Relámpago (15 preg.)",
            category: "all",
            count: 15,
            mode: "exam",
            timeMinutes: 10,
            passPercentage: 80,
            avoidRepeat: true,
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: false,
            ensureMinImages: 3,
          });
        } else if (preset === "images") {
          startQuiz({
            title: "Señales e Imágenes (27)",
            category: "images",
            count: "all",
            mode: "practice",
            timeMinutes: 0,
            passPercentage: 80,
            avoidRepeat: false,
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: true,
          });
        } else if (preset === "weak") {
          startWeakPointsQuiz();
        } else if (preset === "survival") {
          startQuiz({
            title: "Supervivencia (3 vidas)",
            category: "all",
            count: "all",
            mode: "survival",
            timeMinutes: 0,
            passPercentage: 80,
            avoidRepeat: true,
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: false,
          });
        } else if (preset === "unseen") {
          let unseenPool = getUnseenInCycleQuestions();
          if (unseenPool.length === 0) {
            resetCurrentCycle();
            updateGlobalStats();
            unseenPool = DATA.questions.slice();
          }
          const take = Math.min(25, unseenPool.length);
          startQuiz({
            title: `Preguntas Nuevas (${take})`,
            category: "unseen",
            count: take,
            mode: "exam",
            timeMinutes: 0,
            passPercentage: 80,
            avoidRepeat: true,
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: false,
          });
        }
      });
    });

    // Configurator controls
    els.countChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-chip");
      if (!btn || btn.disabled) return;
      config.count = btn.dataset.count === "all" ? "all" : Number(btn.dataset.count);
      syncConfigUI();
    });

    els.countMinusBtn.addEventListener("click", () => {
      const cur = parseInt(els.customCountInput.value, 10) || 1;
      setExactCount(cur - 1);
    });

    els.countPlusBtn.addEventListener("click", () => {
      const cur = parseInt(els.customCountInput.value, 10) || 0;
      setExactCount(cur + 1);
    });

    els.customCountInput.addEventListener("change", () => {
      setExactCount(els.customCountInput.value);
    });

    els.customCountInput.addEventListener("input", () => {
      const raw = els.customCountInput.value;
      if (!raw) return;
      const n = parseInt(raw, 10);
      const max = getFilteredPool(config).length;
      if (!Number.isNaN(n) && n >= 1 && n <= max) {
        config.count = n;
        syncConfigUI();
      }
    });

    els.modeSegmented.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      config.mode = btn.dataset.mode;
      syncConfigUI();
    });

    els.timerChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-chip");
      if (!btn) return;
      config.timeMinutes = Number(btn.dataset.minutes);
      syncConfigUI();
    });

    els.passChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-chip");
      if (!btn) return;
      config.passPercentage = Number(btn.dataset.pass);
      syncConfigUI();
    });

    els.avoidRepeatToggle.addEventListener("change", () => {
      config.avoidRepeat = els.avoidRepeatToggle.checked;
      syncConfigUI();
    });

    els.shuffleQuestionsToggle.addEventListener("change", () => {
      config.shuffleQuestions = els.shuffleQuestionsToggle.checked;
      syncConfigUI();
    });

    els.shuffleOptionsToggle.addEventListener("change", () => {
      config.shuffleOptions = els.shuffleOptionsToggle.checked;
      syncConfigUI();
    });

    els.onlyImagesToggle.addEventListener("change", () => {
      config.onlyImages = els.onlyImagesToggle.checked;
      if (!config.onlyImages && config.category === "images") {
        config.category = "all";
      }
      syncConfigUI();
    });

    els.startCustomBtn.addEventListener("click", () => {
      const catName = CATEGORY_MAP.get(config.category)?.short || "Personalizado";
      const suffix = config.onlyImages && config.category !== "images" ? " (con imágenes)" : "";
      startQuiz({
        ...config,
        title: `Cuestionario · ${catName}${suffix}`,
      });
    });

    // Quiz controls
    els.quitQuizBtn.addEventListener("click", () =>
      guardLeaveActiveQuiz(() => {
        updateGlobalStats();
        showView("home");
      })
    );
    els.finishQuizTopBtn.addEventListener("click", requestFinishQuiz);

    els.flagQuestionBtn.addEventListener("click", () => {
      if (!session || session.finished) return;
      const idx = session.currentIndex;
      if (session.flags.has(idx)) session.flags.delete(idx);
      else session.flags.add(idx);
      renderCurrentQuestion();
    });

    els.prevQuestionBtn.addEventListener("click", () => {
      if (!session || session.currentIndex <= 0 || session.survivalGameOver) return;
      session.currentIndex--;
      renderCurrentQuestion();
    });

    els.nextQuestionBtn.addEventListener("click", () => {
      if (!session) return;
      if (session.survivalGameOver) {
        finishQuiz(false);
        return;
      }
      if (session.currentIndex < session.items.length - 1) {
        session.currentIndex++;
        renderCurrentQuestion();
      } else {
        requestFinishQuiz();
      }
    });

    // Results actions
    els.repeatQuizBtn.addEventListener("click", () => {
      if (!session) return;
      const prevCfg = { ...session.config };
      delete prevCfg.explicitQuestions;
      if (prevCfg.category === "weak" && getWeakQuestionIds().length === 0) {
        showView("home");
        return;
      }
      startQuiz(prevCfg);
    });

    els.backToHomeBtn.addEventListener("click", () => {
      updateGlobalStats();
      showView("home");
    });

    els.reviewFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn || !session) return;
      activeReviewFilter = btn.dataset.filter;
      renderReviewFilters();
      renderReviewList();
    });

    // Signals Guide controls
    els.signalsQuizBtn.addEventListener("click", () => {
      startQuiz({
        title: "Señales e Imágenes (27)",
        category: "images",
        count: "all",
        mode: "practice",
        timeMinutes: 0,
        passPercentage: 80,
        avoidRepeat: false,
        shuffleQuestions: true,
        shuffleOptions: false,
        onlyImages: true,
      });
    });

    els.signalsSearchInput.addEventListener("input", () => {
      signalSearchQuery = els.signalsSearchInput.value;
      renderSignalsGuide();
    });

    els.signalsFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeSignalGroup = btn.dataset.group;
      renderSignalsGuide();
    });

    // History actions
    els.historyNewQuizBtn.addEventListener("click", () => {
      updateGlobalStats();
      showView("home");
    });

    els.resetWeakHistoryBtn.addEventListener("click", () => {
      openConfirmModal(
        "¿Limpiar lista de puntos débiles?",
        "Se reiniciará tu lista de preguntas difíciles. Tus notas del historial no se borrarán.",
        "Limpiar puntos débiles",
        () => {
          clearAllWeakFlags();
          updateGlobalStats();
          renderHistory();
        }
      );
    });

    els.clearHistoryBtn.addEventListener("click", () => {
      openConfirmModal(
        "¿Borrar historial de notas?",
        "Se eliminarán todos los resultados guardados en este navegador. Esta acción no se puede deshacer.",
        "Borrar historial",
        () => {
          saveHistory([]);
          updateGlobalStats();
          renderHistory();
        }
      );
    });

    // Modals
    els.cancelModalBtn.addEventListener("click", closeConfirmModal);
    els.confirmModalBtn.addEventListener("click", () => {
      const fn = modalConfirmHandler;
      closeConfirmModal();
      if (fn) fn();
    });
    els.confirmModal.addEventListener("click", (e) => {
      if (e.target === els.confirmModal) closeConfirmModal();
    });

    els.lightboxCloseBtn.addEventListener("click", closeLightbox);
    els.lightboxModal.addEventListener("click", (e) => {
      if (e.target === els.lightboxModal) closeLightbox();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (!els.lightboxModal.classList.contains("hidden")) {
        if (e.key === "Escape") closeLightbox();
        return;
      }
      if (!els.confirmModal.classList.contains("hidden")) {
        if (e.key === "Escape") closeConfirmModal();
        return;
      }
      if (!views.quiz.classList.contains("active") || !session || session.finished) return;

      const key = e.key.toLowerCase();
      const item = session.items[session.currentIndex];
      const maxOpts = item.displayOptions.length;

      if (["a", "b", "c", "d"].includes(key)) {
        const idx = ["a", "b", "c", "d"].indexOf(key);
        if (idx < maxOpts) selectOption(idx);
      } else if (["1", "2", "3", "4"].includes(key)) {
        const idx = Number(key) - 1;
        if (idx < maxOpts) selectOption(idx);
      } else if (e.key === "ArrowRight") {
        if (session.survivalGameOver) {
          finishQuiz(false);
        } else if (session.currentIndex < session.items.length - 1) {
          session.currentIndex++;
          renderCurrentQuestion();
        }
      } else if (e.key === "ArrowLeft") {
        if (!session.survivalGameOver && session.currentIndex > 0) {
          session.currentIndex--;
          renderCurrentQuestion();
        }
      }
    });
  }

  // ========== BOOTSTRAP ==========
  updateGlobalStats();
  renderSignalsGuide();
  initEvents();
})();
