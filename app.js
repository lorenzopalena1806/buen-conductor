(() => {
  "use strict";

  const DATA = window.QUIZ_DATA;
  if (!DATA || !Array.isArray(DATA.questions)) {
    alert("Error al cargar el banco de preguntas (questions.js).");
    return;
  }

  const STORAGE_KEY = "cba_buen_conductor_history_v1";
  const RING_CIRCUMFERENCE = 2 * Math.PI * 58; // r=58 -> 364.4247

  const CATEGORY_MAP = new Map(DATA.categories.map((c) => [c.id, c]));

  // ========== STATE ==========
  const config = {
    category: "all",
    count: 30, // number or "all"
    mode: "exam", // "exam" | "practice"
    timeMinutes: 0, // 0 = unlimited
    passPercentage: 80,
    shuffleQuestions: true,
    shuffleOptions: false,
    onlyImages: false,
  };

  let session = null; // active or completed quiz session
  let timerInterval = null;
  let modalConfirmHandler = null;
  let activeReviewFilter = "all";

  // ========== DOM REFS ==========
  const views = {
    home: document.getElementById("viewHome"),
    quiz: document.getElementById("viewQuiz"),
    results: document.getElementById("viewResults"),
    history: document.getElementById("viewHistory"),
  };

  const els = {
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    navHomeBtn: document.getElementById("navHomeBtn"),
    navHistoryBtn: document.getElementById("navHistoryBtn"),
    historyCountBadge: document.getElementById("historyCountBadge"),

    metaTotalQ: document.getElementById("metaTotalQ"),
    metaImgQ: document.getElementById("metaImgQ"),
    metaBestGrade: document.getElementById("metaBestGrade"),

    categoryPills: document.getElementById("categoryPills"),
    countChips: document.getElementById("countChips"),
    modeSegmented: document.getElementById("modeSegmented"),
    timerChips: document.getElementById("timerChips"),
    passChips: document.getElementById("passChips"),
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
    quizTimerPill: document.getElementById("quizTimerPill"),
    quizTimerText: document.getElementById("quizTimerText"),
    finishQuizTopBtn: document.getElementById("finishQuizTopBtn"),

    qNumberBadge: document.getElementById("qNumberBadge"),
    qManualRef: document.getElementById("qManualRef"),
    qCategoryBadge: document.getElementById("qCategoryBadge"),
    qImageBadge: document.getElementById("qImageBadge"),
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
    kpiTime: document.getElementById("kpiTime"),
    retryWrongBtn: document.getElementById("retryWrongBtn"),
    retryWrongLabel: document.getElementById("retryWrongLabel"),
    repeatQuizBtn: document.getElementById("repeatQuizBtn"),
    backToHomeBtn: document.getElementById("backToHomeBtn"),
    breakdownCard: document.getElementById("breakdownCard"),
    breakdownList: document.getElementById("breakdownList"),
    reviewFilters: document.getElementById("reviewFilters"),
    reviewList: document.getElementById("reviewList"),

    historyOverview: document.getElementById("historyOverview"),
    historyList: document.getElementById("historyList"),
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

  // ========== HELPERS ==========
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatGrade10(scoreRatio) {
    const val = (scoreRatio * 10).toFixed(1).replace(".", ",");
    return val;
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

  function getCategoryCount(catId, onlyImages = false) {
    return DATA.questions.filter((q) => {
      if (catId === "images") return q.hasImage;
      const catMatch = catId === "all" || q.category === catId;
      return catMatch && (!onlyImages || q.hasImage);
    }).length;
  }

  function getFilteredPool(cfg) {
    return DATA.questions.filter((q) => {
      if (cfg.category === "images") return q.hasImage;
      const catMatch = cfg.category === "all" || q.category === cfg.category;
      return catMatch && (!cfg.onlyImages || q.hasImage);
    });
  }

  // ========== STORAGE (HISTORY) ==========
  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 60)));
    } catch {
      // ignore storage quota errors
    }
  }

  function updateGlobalStats() {
    const history = loadHistory();
    els.metaTotalQ.textContent = DATA.meta.totalQuestions;
    els.metaImgQ.textContent = DATA.meta.imageQuestions;

    if (history.length > 0) {
      els.historyCountBadge.textContent = history.length;
      els.historyCountBadge.classList.remove("hidden");
      const best = Math.max(...history.map((h) => h.grade10));
      els.metaBestGrade.textContent = `${best.toFixed(1).replace(".", ",")}/10`;
    } else {
      els.historyCountBadge.classList.add("hidden");
      els.metaBestGrade.textContent = "—";
    }
  }

  // ========== VIEW NAVIGATION ==========
  function showView(name) {
    Object.entries(views).forEach(([k, el]) => {
      el.classList.toggle("active", k === name);
    });
    els.navHomeBtn.classList.toggle("active", name === "home" || name === "quiz" || name === "results");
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
    DATA.categories.forEach((cat) => {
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
          els.onlyImagesToggle.checked = true;
        } else {
          // If the chosen category has 0 image questions, auto-disable onlyImages
          if (config.onlyImages && getCategoryCount(cat.id, true) === 0) {
            config.onlyImages = false;
            els.onlyImagesToggle.checked = false;
          }
        }
        syncConfigUI();
      });
      els.categoryPills.appendChild(btn);
    });
  }

  function syncConfigUI() {
    // Update category pill active states
    els.categoryPills.querySelectorAll(".cat-pill").forEach((b) => {
      const active = b.dataset.cat === config.category;
      b.classList.toggle("active", active);
      b.setAttribute("aria-checked", String(active));
    });

    const pool = getFilteredPool(config);
    const available = pool.length;
    els.availableCountPill.textContent = `${available} disponible${available === 1 ? "" : "s"}`;

    // Sync count chips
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

    // If selected numeric count exceeds available, switch to "all"
    if (config.count !== "all" && config.count > available) {
      config.count = "all";
    }

    countBtns.forEach((btn) => {
      const val = btn.dataset.count;
      const isSelected = (config.count === "all" && val === "all") || Number(val) === config.count;
      btn.classList.toggle("active", isSelected);
    });

    // Sync mode buttons
    els.modeSegmented.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === config.mode);
    });

    // Sync timer chips
    els.timerChips.querySelectorAll(".choice-chip").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.minutes) === config.timeMinutes);
    });

    // Sync pass chips
    els.passChips.querySelectorAll(".choice-chip").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.pass) === config.passPercentage);
    });

    // Sync toggles
    els.shuffleQuestionsToggle.checked = config.shuffleQuestions;
    els.shuffleOptionsToggle.checked = config.shuffleOptions;
    els.onlyImagesToggle.checked = config.onlyImages;

    // Summary line
    const actualCount = config.count === "all" ? available : Math.min(config.count, available);
    const modeLabel = config.mode === "exam" ? "Modo Examen" : "Modo Práctica";
    const timerLabel = config.timeMinutes > 0 ? `${config.timeMinutes} min` : "Sin tiempo";
    const passGrade = (config.passPercentage / 10).toFixed(1).replace(".", ",");
    els.configSummaryText.textContent =
      actualCount > 0
        ? `${actualCount} pregunta${actualCount === 1 ? "" : "s"} · ${modeLabel} · ${timerLabel} · Aprueba con ${passGrade}`
        : "No hay preguntas que coincidan con los filtros seleccionados.";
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
      const targetCount = cfg.count === "all" ? pool.length : Math.min(cfg.count, pool.length);

      if (cfg.ensureMinImages && cfg.category === "all" && !cfg.onlyImages && targetCount >= 10) {
        // Ensure a balanced inclusion of image questions in standard exam simulator
        const imgPool = shuffleArray(pool.filter((q) => q.hasImage));
        const txtPool = shuffleArray(pool.filter((q) => !q.hasImage));
        const minImgs = Math.min(cfg.ensureMinImages, imgPool.length, targetCount);
        const picked = imgPool.slice(0, minImgs);
        const remaining = shuffleArray(imgPool.slice(minImgs).concat(txtPool));
        selected = shuffleArray(picked.concat(remaining.slice(0, targetCount - minImgs)));
      } else {
        const ordered = cfg.shuffleQuestions ? shuffleArray(pool) : pool.slice();
        selected = ordered.slice(0, targetCount);
      }
    }

    const items = buildSessionItems(selected, cfg.shuffleOptions);
    session = {
      config: cfg,
      title: cfg.title || CATEGORY_MAP.get(cfg.category)?.name || "Cuestionario",
      items,
      currentIndex: 0,
      answers: new Array(items.length).fill(null), // display index chosen
      flags: new Set(),
      startedAt: Date.now(),
      elapsedSeconds: 0,
      timeLimitSeconds: (cfg.timeMinutes || 0) * 60,
      finished: false,
    };

    els.quizModeBadge.textContent = cfg.mode === "exam" ? "Modo Examen" : "Modo Práctica";
    els.quizTimerPill.classList.remove("timer-low");
    renderNavigatorGrid();
    renderCurrentQuestion();
    startTimer();
    showView("quiz");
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
        if (session.config.mode === "practice") {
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
    const isPractice = session.config.mode === "practice";
    const isLocked = isPractice && chosen !== null;

    // Metadata badges
    els.qNumberBadge.textContent = `Pregunta ${idx + 1}`;
    els.qManualRef.textContent = `Manual #${item.id}`;
    els.qCategoryBadge.textContent = CATEGORY_MAP.get(item.category)?.short || "General";
    els.qImageBadge.classList.toggle("hidden", !item.hasImage);

    // Flag state
    const isFlagged = session.flags.has(idx);
    els.flagQuestionBtn.classList.toggle("flagged", isFlagged);
    els.flagQuestionBtn.setAttribute("aria-pressed", String(isFlagged));
    els.flagBtnLabel.textContent = isFlagged ? "Marcada" : "Marcar";

    // Question text
    els.questionText.textContent = item.question;

    // Question media (diagram or sign)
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
      if (isLocked) {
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

      if (statusIcon) {
        btn.insertAdjacentHTML("beforeend", statusIcon);
      }

      btn.addEventListener("click", () => selectOption(optIdx));
      els.optionsList.appendChild(btn);
    });

    // Practice feedback banner
    if (isLocked) {
      const isRight = chosen === item.correctDisplayIndex;
      const correctOpt = item.displayOptions[item.correctDisplayIndex];
      els.feedbackBanner.className = `feedback-banner ${isRight ? "fb-correct" : "fb-wrong"}`;
      if (isRight) {
        els.feedbackBanner.innerHTML = `<strong>¡Correcto!</strong> Bien respondido.`;
      } else {
        const ansDesc = correctOpt.text
          ? `opción ${correctOpt.displayLetter.toUpperCase()}) ${escapeHtml(correctOpt.text)}`
          : `opción ${correctOpt.displayLetter.toUpperCase()})`;
        els.feedbackBanner.innerHTML = `<strong>Incorrecto.</strong> La respuesta correcta es la ${ansDesc}.`;
      }
      els.feedbackBanner.classList.remove("hidden");
    } else {
      els.feedbackBanner.classList.add("hidden");
    }

    // Navigation buttons
    els.prevQuestionBtn.disabled = idx === 0;
    const isLast = idx === session.items.length - 1;
    els.nextBtnText.textContent = isLast ? "Finalizar y ver nota" : "Siguiente";

    updateNavigatorStates();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function selectOption(optIdx) {
    if (!session || session.finished) return;
    const idx = session.currentIndex;
    if (session.config.mode === "practice" && session.answers[idx] !== null) {
      return; // locked in practice mode
    }
    session.answers[idx] = optIdx;
    renderCurrentQuestion();
  }

  function requestFinishQuiz() {
    if (!session || session.finished) return;
    const total = session.items.length;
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

    // Save to history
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
    });
    saveHistory(history);
    updateGlobalStats();

    renderResults();
    showView("results");
  }

  function renderResults() {
    const r = session.result;
    const passPct = session.config.passPercentage;
    const passGradeStr = (passPct / 10).toFixed(1).replace(".", ",");

    els.resultsHero.classList.remove("passed", "failed");
    els.resultsHero.classList.add(r.passed ? "passed" : "failed");

    els.resGradeOutOf10.textContent = formatGrade10(r.ratio);
    els.resStatusBadge.textContent = r.passed ? "¡APROBADO!" : "DESAPROBADO";
    els.resPercentText.textContent = `${r.pctRounded}% de aciertos (${r.correct}/${r.total})`;

    if (session.timedOut) {
      els.resHeadline.textContent = r.passed
        ? "¡Tiempo cumplido — Aprobaste!"
        : "Se agotó el tiempo del examen";
    } else if (r.ratio === 1) {
      els.resHeadline.textContent = "¡Puntaje perfecto! Impecable";
    } else if (r.passed) {
      els.resHeadline.textContent = "¡Muy buen trabajo! Aprobaste el cuestionario";
    } else if (r.pctRounded >= passPct - 15) {
      els.resHeadline.textContent = "¡Estuviste muy cerca! Repasá los errores";
    } else {
      els.resHeadline.textContent = "Seguí practicando para afianzar las normas";
    }

    els.resSubline.textContent = `Nota mínima configurada: ${passGradeStr} / 10 (${passPct}%).`;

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
    els.kpiSkipped.textContent = String(r.skipped);
    els.kpiTime.textContent = formatTime(session.elapsedSeconds);

    // Retry wrong/skipped button
    const missedQuestions = session.items
      .filter((item, idx) => session.answers[idx] !== item.correctDisplayIndex)
      .map((item) => DATA.questions.find((q) => q.id === item.id))
      .filter(Boolean);

    if (missedQuestions.length > 0) {
      els.retryWrongBtn.classList.remove("hidden");
      els.retryWrongLabel.textContent = `Practicar errores (${missedQuestions.length})`;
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

    // Breakdown by category + image questions
    renderBreakdown();

    // Update review filter counts & render list
    activeReviewFilter = "all";
    renderReviewFilters();
    renderReviewList();
  }

  function renderBreakdown() {
    const groups = [];

    // Image questions summary if any present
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

    // Per-category breakdown
    const byCat = new Map();
    session.items.forEach((item, idx) => {
      if (!byCat.has(item.category)) {
        byCat.set(item.category, { correct: 0, total: 0 });
      }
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
      `;

      // Wire lightbox on review images
      article.querySelectorAll("img[data-zoom-src]").forEach((imgEl) => {
        imgEl.addEventListener("click", () => {
          openLightbox(imgEl.dataset.zoomSrc, imgEl.dataset.zoomAlt);
        });
      });

      els.reviewList.appendChild(article);
    });
  }

  // ========== HISTORY VIEW ==========
  function renderHistory() {
    const history = loadHistory();
    els.clearHistoryBtn.disabled = history.length === 0;

    if (history.length === 0) {
      els.historyOverview.innerHTML = "";
      els.historyList.innerHTML = `
        <div class="empty-state">
          <h3>Todavía no rendiste ningún cuestionario</h3>
          <p>Completá un simulacro o una práctica y tus notas aparecerán registradas aquí.</p>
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
    history.forEach((h) => {
      const row = document.createElement("div");
      row.className = "history-row";
      const modeLbl = h.mode === "exam" ? "Examen" : "Práctica";
      row.innerHTML = `
        <div class="history-main">
          <div class="history-grade ${h.passed ? "pass" : "fail"}">
            ${h.grade10.toFixed(1).replace(".", ",")}
          </div>
          <div>
            <div class="history-title">${escapeHtml(h.title)}</div>
            <div class="history-sub">${formatDate(h.date)} · ${modeLbl} · ${h.passed ? "Aprobado" : "Desaprobado"} (mín. ${(h.passPercentage / 10).toFixed(1).replace(".", ",")})</div>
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
  function initEvents() {
    // Top navigation
    els.brandHomeBtn.addEventListener("click", () => guardLeaveActiveQuiz(() => showView("home")));
    els.navHomeBtn.addEventListener("click", () => guardLeaveActiveQuiz(() => showView("home")));
    els.navHistoryBtn.addEventListener("click", () =>
      guardLeaveActiveQuiz(() => {
        renderHistory();
        showView("history");
      })
    );

    // Quick-start presets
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
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: false,
            ensureMinImages: 5,
          });
        } else if (preset === "images") {
          startQuiz({
            title: "Señales e Imágenes (27)",
            category: "images",
            count: "all",
            mode: "practice",
            timeMinutes: 0,
            passPercentage: 80,
            shuffleQuestions: true,
            shuffleOptions: false,
            onlyImages: true,
          });
        } else if (preset === "full") {
          startQuiz({
            title: "Manual Completo (205 preguntas)",
            category: "all",
            count: "all",
            mode: "exam",
            timeMinutes: 0,
            passPercentage: 80,
            shuffleQuestions: false,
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
    els.quitQuizBtn.addEventListener("click", () => guardLeaveActiveQuiz(() => showView("home")));
    els.finishQuizTopBtn.addEventListener("click", requestFinishQuiz);

    els.flagQuestionBtn.addEventListener("click", () => {
      if (!session || session.finished) return;
      const idx = session.currentIndex;
      if (session.flags.has(idx)) session.flags.delete(idx);
      else session.flags.add(idx);
      renderCurrentQuestion();
    });

    els.prevQuestionBtn.addEventListener("click", () => {
      if (!session || session.currentIndex <= 0) return;
      session.currentIndex--;
      renderCurrentQuestion();
    });

    els.nextQuestionBtn.addEventListener("click", () => {
      if (!session) return;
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
      startQuiz(prevCfg);
    });

    els.backToHomeBtn.addEventListener("click", () => showView("home"));

    els.reviewFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn || !session) return;
      activeReviewFilter = btn.dataset.filter;
      renderReviewFilters();
      renderReviewList();
    });

    // History actions
    els.historyNewQuizBtn.addEventListener("click", () => showView("home"));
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

    // Keyboard shortcuts during quiz & modals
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
        if (session.currentIndex < session.items.length - 1) {
          session.currentIndex++;
          renderCurrentQuestion();
        }
      } else if (e.key === "ArrowLeft") {
        if (session.currentIndex > 0) {
          session.currentIndex--;
          renderCurrentQuestion();
        }
      }
    });
  }

  // ========== BOOTSTRAP ==========
  renderCategoryPills();
  syncConfigUI();
  updateGlobalStats();
  initEvents();
})();
