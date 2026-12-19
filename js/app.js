// Mạng máy tính Studio (TH02038) — Full Interactive Engine
(function () {
  "use strict";

  const BANK_QUESTIONS = window.MMT_QUESTIONS || [];
  const MOCK_09_QUESTIONS = window.MMT_MOCK_09 || [];
  const ALL_QUESTIONS = [...BANK_QUESTIONS, ...MOCK_09_QUESTIONS];
  const Q_MAP = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));
  const FLASHCARDS = window.MMT_FLASHCARDS || [];
  const THEORY = window.MMT_THEORY || [];
  const SLIDES = window.MMT_SLIDES || {};
  const Storage = window.MmtStorage;
  const Search = window.MmtSearch;
  const Fx = window.MmtEffects;

  const DECKS = [
    {
      key: "C1",
      title: "Chương 1 — Tổng quan & Kiến trúc mạng",
      sub: "Chuyển mạch, Độ trễ, Thông lượng, OSI & TCP/IP",
      examMinutes: 30
    },
    {
      key: "C2",
      title: "Chương 2 — Tầng Ứng dụng",
      sub: "DNS, HTTP/HTTPS, Cookie, Proxy, Email & FTP",
      examMinutes: 30
    },
    {
      key: "C3",
      title: "Chương 3 — Tầng Giao vận",
      sub: "UDP, Checksum, GBN/SR, TCP, RTT & Tắc nghẽn",
      examMinutes: 35
    },
    {
      key: "C4",
      title: "Chương 4 — Tầng Mạng",
      sub: "IPv4/CIDR, Phân mảnh, NAT, IPv6, ICMP, OSPF & BGP",
      examMinutes: 35
    },
    {
      key: "C5",
      title: "Chương 5 — Tầng Liên kết dữ liệu",
      sub: "MAC, CRC, CSMA/CD, Switch, ARP, Ethernet, VLAN & WLAN",
      examMinutes: 30
    },
    {
      key: "EX09",
      title: "Đề thi mẫu MMT 09",
      sub: "50 câu đề thi mẫu tổng hợp (tách riêng)",
      examMinutes: 50
    }
  ];

  const CH_NAMES = {
    C1: "Chương 1: Tổng quan & Kiến trúc mạng",
    C2: "Chương 2: Tầng Ứng dụng",
    C3: "Chương 3: Tầng Giao vận",
    C4: "Chương 4: Tầng Mạng",
    C5: "Chương 5: Tầng Liên kết dữ liệu"
  };

  const MODE_LABELS = {
    exam: "Thi thử",
    practice: "Luyện tập",
    study: "Học nhanh",
    review: "Xem lại"
  };

  // Runtime state
  let session = null;
  let timerHandle = null;
  let toastHandle = null;
  let noteTargetId = null;
  let lastNavDir = "pop";
  let lastFeedback = null;
  let pendingConfirmAction = null;
  let autoNextTimer = null;
  let suppressFcClickUntil = 0;

  // Flashcard state
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;
  let lastFcNavDir = "none";

  // Theory / Traps / Mistakes tabs
  let activeTheoryId = THEORY[0] ? THEORY[0].id : null;
  let activeTrapTab = "traps";
  let activeMistakeTab = "mistakes";

  // Exact-page source document viewer state
  const docState = {
    chapter: "C1",
    page: 1,
    mode: "pdf",
    refPages: []
  };

  // ==================== HELPERS ====================
  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso);
      return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    } catch (_) {
      return "";
    }
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastHandle);
    toastHandle = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function haptic(pattern) {
    try {
      if (navigator && typeof navigator.vibrate === "function") {
        navigator.vibrate(pattern);
      }
    } catch (_) {}
  }

  function clearAutoNext() {
    if (autoNextTimer) {
      clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
  }

  function syncAutoNextBtn() {
    const btn = $("btn-ws-autonext");
    if (!btn) return;
    const on = Boolean(Storage.load().autoNext);
    btn.classList.toggle("is-active-auto", on);
    btn.textContent = on ? "Tự chuyển: Bật" : "Tự chuyển";
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function switchView(viewId) {
    clearAutoNext();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(viewId).classList.add("active");
    if (viewId !== "view-exam") {
      stopTimer();
      closeMobileOmr();
    }
    if (Fx) {
      if (viewId === "view-dashboard" && Fx.isEnabled()) Fx.startHeroLoop();
      else Fx.stopHeroLoop();
    }
  }

  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }

  function openConfirmModal(title, message, onConfirm) {
    $("confirm-title").textContent = title || "Xác nhận";
    $("confirm-message").textContent = message || "Bạn có chắc chắn muốn tiếp tục?";
    pendingConfirmAction = typeof onConfirm === "function" ? onConfirm : null;
    openModal("modal-confirm");
  }

  function getOrderedOptions(q, sess) {
    if (!q || !Array.isArray(q.options)) return [];
    const order = sess && sess.optionOrderMap && sess.optionOrderMap[q.id];
    const displayKeys = ["A", "B", "C", "D", "E"];
    if (!order || order.length !== q.options.length) {
      return q.options.map((op, i) => ({
        displayKey: displayKeys[i] || op.key,
        origKey: op.key,
        text: op.text
      }));
    }
    const byKey = Object.fromEntries(q.options.map((o) => [o.key, o]));
    return order.map((k, i) => ({
      displayKey: displayKeys[i] || k,
      origKey: k,
      text: byKey[k] ? byKey[k].text : ""
    }));
  }

  function getCorrectDisplayKey(q, sess) {
    const opts = getOrderedOptions(q, sess);
    const hit = opts.find((o) => o.origKey === q.correctKey);
    return hit ? hit.displayKey : q.correctKey;
  }

  function isQuestionAnswered(qId, sess) {
    return Boolean(sess.answers[qId]);
  }

  function isQuestionCorrect(qId, sess) {
    const q = Q_MAP[qId];
    return Boolean(q && sess.answers[qId] === q.correctKey);
  }

  function getFilteredIds(sess) {
    if (!sess) return [];
    let ids = sess.questionIds.slice();
    if (sess.wsChapter && sess.wsChapter !== "all") {
      ids = ids.filter((id) => Q_MAP[id] && Q_MAP[id].chapter === sess.wsChapter);
    }
    if (sess.trapOnly) {
      ids = ids.filter((id) => Q_MAP[id] && Boolean(Q_MAP[id].trapNote));
    }
    if (sess.searchQuery && sess.searchQuery.trim()) {
      const qs = ids.map((id) => Q_MAP[id]).filter(Boolean);
      ids = Search.filterQuestions(qs, sess.searchQuery).map((q) => q.id);
    }
    return ids;
  }

  function persistDraft() {
    if (!session || session.mode === "review" || session.mode === "study") return;
    Storage.saveDraft({
      mode: session.mode,
      title: session.title,
      deckKey: session.deckKey,
      questionIds: session.questionIds,
      optionOrderMap: session.optionOrderMap,
      answers: session.answers,
      currentIndex: session.currentIndex,
      remainingSec: session.remainingSec,
      totalSec: session.totalSec,
      startedAt: session.startedAt
    });
  }

  function getCategoryBadgeClass(cat) {
    if (cat === "calc") return "badge badge-purple";
    if (cat === "protocol") return "badge badge-amber";
    return "badge badge-gray";
  }

  // ==================== EXACT-PAGE SOURCE DOCUMENT VIEWER ====================
  function parseSlidePages(slideRef, chapter) {
    const info = SLIDES[chapter];
    const maxP = info ? info.total : 999;
    const raw = String(slideRef || "");
    const set = new Set();

    const rangeRe = /(\d+)\s*[–—-]\s*(\d+)/g;
    let m;
    while ((m = rangeRe.exec(raw)) !== null) {
      let a = Number(m[1]);
      let b = Number(m[2]);
      if (a > b) [a, b] = [b, a];
      for (let p = a; p <= b && set.size < 12; p++) {
        if (p >= 1 && p <= maxP) set.add(p);
      }
    }
    const singleRe = /\d+/g;
    while ((m = singleRe.exec(raw)) !== null) {
      const p = Number(m[0]);
      if (p >= 1 && p <= maxP && set.size < 12) set.add(p);
    }
    return Array.from(set).sort((a, b) => a - b);
  }

  function openDocViewer({ chapter, page, slideRef }) {
    const ch = SLIDES[chapter] ? chapter : "C1";
    const info = SLIDES[ch];
    const refPages = parseSlidePages(slideRef, ch);
    const target = Math.max(1, Math.min(info ? info.total : 1, Number(page) || refPages[0] || 1));

    docState.chapter = ch;
    docState.page = target;
    docState.refPages = refPages;
    docState.mode = window.innerWidth <= 640 ? "text" : "pdf";
    openModal("modal-doc");
    renderDocViewer();
  }

  function renderDocViewer() {
    const info = SLIDES[docState.chapter];
    if (!info) return;
    docState.page = Math.max(1, Math.min(info.total, Number(docState.page) || 1));

    $("doc-modal-title").textContent = `${info.title} · Trang ${docState.page}/${info.total}`;
    $("doc-chapter-select").value = docState.chapter;
    $("doc-page-input").max = String(info.total);
    $("doc-page-input").value = String(docState.page);
    $("doc-page-total").textContent = String(info.total);
    $("btn-doc-prev").disabled = docState.page <= 1;
    $("btn-doc-next").disabled = docState.page >= info.total;
    $("btn-doc-tab-pdf").classList.toggle("active", docState.mode === "pdf");
    $("btn-doc-tab-text").classList.toggle("active", docState.mode === "text");
    $("doc-open-newtab").href = `${info.file}#page=${docState.page}`;

    const pillsEl = $("doc-ref-pills");
    if (docState.refPages.length) {
      pillsEl.innerHTML = `<span class="muted-small" style="margin-right:2px;">Vị trí câu:</span>` + docState.refPages
        .map((p) => `<button type="button" class="doc-ref-pill ${p === docState.page ? "active" : ""}" data-doc-jump="${p}">Slide ${p}</button>`)
        .join("");
    } else {
      pillsEl.innerHTML = "";
    }

    const pdfWrap = $("doc-pdf-wrap");
    const textWrap = $("doc-text-wrap");
    if (docState.mode === "pdf") {
      textWrap.classList.add("hidden");
      pdfWrap.classList.remove("hidden");
      const src = `${info.file}?p=${docState.page}#page=${docState.page}&view=FitH`;
      pdfWrap.innerHTML = `<iframe class="doc-pdf-frame" src="${esc(src)}" title="PDF ${esc(info.title)} trang ${docState.page}"></iframe>`;
    } else {
      pdfWrap.classList.add("hidden");
      pdfWrap.innerHTML = "";
      textWrap.classList.remove("hidden");
      const txt = (info.pages && info.pages[docState.page - 1]) || "";
      textWrap.innerHTML = `
        <article class="doc-slide-card">
          <div class="doc-slide-head">
            <strong>${esc(info.title)} — Slide ${docState.page} / ${info.total}</strong>
            <a class="btn btn-outline btn-xs" href="${esc(info.file)}#page=${docState.page}" target="_blank" rel="noopener">Mở PDF gốc trang ${docState.page} &#8599;</a>
          </div>
          <div class="doc-slide-body">${txt ? esc(txt) : "<em>(Slide này chủ yếu là hình ảnh/sơ đồ — hãy chuyển sang tab <strong>PDF gốc</strong> để xem trực tiếp.)</em>"}</div>
        </article>
      `;
    }
  }

  // ==================== DASHBOARD ====================
  function renderDashboard() {
    const st = Storage.load();
    const total = ALL_QUESTIONS.length;
    const mastered = st.masteredQuestions.filter((id) => Q_MAP[id]).length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    const mistakeCount = Object.keys(st.mistakes).filter((id) => Q_MAP[id]).length;
    const trapCount = ALL_QUESTIONS.filter((q) => Boolean(q.trapNote)).length;

    $("fc-badge-count").textContent = FLASHCARDS.length;
    $("trap-badge-count").textContent = trapCount;
    $("mistake-count-badge").textContent = mistakeCount;
    $("mastery-stat-label").textContent = `${mastered} / ${total} câu (${pct}%)`;
    $("mastery-bar-fill").style.width = `${pct}%`;

    // Resume draft banner
    if (st.draft && Array.isArray(st.draft.questionIds) && st.draft.questionIds.length > 0) {
      const answered = st.draft.questionIds.filter((id) => Q_MAP[id] && st.draft.answers && st.draft.answers[id]).length;
      const modeLbl = MODE_LABELS[st.draft.mode] || "Luyện tập";
      $("resume-info").textContent = ` ${st.draft.title} (${modeLbl}) — Đã làm ${answered}/${st.draft.questionIds.length} câu.`;
      $("resume-banner").classList.remove("hidden");
    } else {
      $("resume-banner").classList.add("hidden");
    }

    // Chapter & Mock Exam cards (6 balanced cards: 3x2)
    const container = $("test-cards-container");
    container.innerHTML = DECKS.map((d, idx) => {
      const qs = getDeckQuestions(d.key);
      const dMastered = qs.filter((q) => st.masteredQuestions.includes(q.id)).length;
      const dMistakes = qs.filter((q) => st.mistakes[q.id]).length;
      const dCalc = qs.filter((q) => q.category === "calc").length;
      const dTraps = qs.filter((q) => Boolean(q.trapNote)).length;
      const dPct = qs.length ? Math.round((dMastered / qs.length) * 100) : 0;
      return `
        <article class="test-card" style="--stagger-i:${idx};" title="${esc(d.sub)}">
          <div class="test-card-head">
            <h2>${esc(d.title)}</h2>
            <span class="badge">${qs.length} câu</span>
          </div>
          <div class="deck-meta-line">
            <span>Đã vững <strong>${dMastered}/${qs.length}</strong> · ${dCalc} tính toán · ${dTraps} bẫy</span>
            ${dMistakes > 0 ? `<span class="badge badge-red">${dMistakes} sai</span>` : `<span class="mono-text">${dPct}%</span>`}
          </div>
          <div class="deck-mini-track">
            <div class="deck-mini-fill" style="width:${dPct}%"></div>
          </div>
          <div class="test-card-actions">
            <button class="btn btn-primary btn-sm" type="button" data-start-deck="${d.key}" data-start-mode="exam">Thi thử (${d.examMinutes}p)</button>
            <button class="btn btn-outline btn-sm" type="button" data-start-deck="${d.key}" data-start-mode="practice">Luyện tập</button>
            <button class="btn btn-outline btn-sm" type="button" data-start-deck="${d.key}" data-start-mode="study">Học nhanh</button>
          </div>
        </article>
      `;
    }).join("");
    if (Fx) Fx.attachTilt(container.querySelectorAll(".test-card"), { maxAngle: 5, liftZ: 5 });

    // Chapter stats table
    $("chapter-stats-tbody").innerHTML = ["C1", "C2", "C3", "C4", "C5"].map((ch) => {
      const qs = ALL_QUESTIONS.filter((q) => q.chapter === ch);
      const m = qs.filter((q) => st.masteredQuestions.includes(q.id)).length;
      const w = qs.filter((q) => st.mistakes[q.id]).length;
      return `
        <tr>
          <td><strong>${ch}</strong> — ${esc(CH_NAMES[ch].split(": ")[1])}</td>
          <td class="mono-text">${m}/${qs.length}</td>
          <td class="mono-text">${w > 0 ? `<span class="badge badge-red">${w}</span>` : "0"}</td>
          <td><button class="btn btn-outline btn-xs" type="button" data-practice-ch="${ch}">Luyện ${ch}</button></td>
        </tr>
      `;
    }).join("");

    // History table
    const hist = st.history || [];
    $("history-count-label").textContent = `${hist.length} lượt`;
    $("history-tbody").innerHTML = hist.length
      ? hist.slice(0, 8).map((h) => `
          <tr>
            <td><strong>${esc(h.title)}</strong></td>
            <td><span class="badge badge-gray">${esc(MODE_LABELS[h.mode] || h.mode)}</span></td>
            <td class="mono-text"><strong>${Number(h.score10).toFixed(1)}</strong> (${h.correct}/${h.total})</td>
            <td class="muted-small">${esc(formatDate(h.date))}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="4" class="empty-cell">Chưa có lịch sử làm bài. Hãy bắt đầu 1 bài thi thử hoặc luyện tập!</td></tr>`;
  }

  // ==================== START SESSION ====================
  function startSession({ mode, title, deckKey, questionIds, minutes = 30, shuffleQ = false, shuffleOpt = false, initialIndex = 0 }) {
    const validIds = questionIds.filter((id) => Q_MAP[id]);
    if (!validIds.length) {
      showToast("Không có câu hỏi nào phù hợp với lựa chọn!");
      return;
    }
    const finalIds = shuffleQ ? shuffleArr(validIds) : validIds.slice();
    const optionOrderMap = {};
    if (shuffleOpt) {
      finalIds.forEach((id) => {
        const q = Q_MAP[id];
        if (q && Array.isArray(q.options)) {
          optionOrderMap[id] = shuffleArr(q.options.map((o) => o.key));
        }
      });
    }

    session = {
      mode,
      title,
      deckKey: deckKey || "custom",
      questionIds: finalIds,
      optionOrderMap,
      answers: {},
      currentIndex: Math.max(0, Math.min(initialIndex || 0, finalIds.length - 1)),
      remainingSec: mode === "exam" ? Math.max(60, Math.round(minutes * 60)) : 0,
      totalSec: mode === "exam" ? Math.max(60, Math.round(minutes * 60)) : 0,
      startedAt: Date.now(),
      finishedAt: null,
      reviewFilter: "all",
      omrChapter: "all",
      searchQuery: "",
      wsChapter: "all",
      trapOnly: false,
      drawerOpen: mode === "study",
      streak: 0,
      gradedOnce: {}
    };
    lastNavDir = "pop";
    lastFeedback = null;

    $("ws-search-input").value = "";
    $("ws-chapter-filter").value = "all";
    $("btn-ws-trap-filter").classList.remove("is-active-filter");
    $("ws-font-size").value = Storage.load().fontSize || "md";

    persistDraft();
    openWorkspace();
  }

  function resumeDraft() {
    const d = Storage.load().draft;
    if (!d || !Array.isArray(d.questionIds) || !d.questionIds.length) {
      showToast("Không tìm thấy bài làm dở.");
      return;
    }
    session = {
      mode: d.mode || "practice",
      title: d.title || "Bài làm đang dở",
      deckKey: d.deckKey || "custom",
      questionIds: d.questionIds.filter((id) => Q_MAP[id]),
      optionOrderMap: d.optionOrderMap || {},
      answers: d.answers || {},
      currentIndex: Math.min(d.currentIndex || 0, d.questionIds.length - 1),
      remainingSec: d.remainingSec || 0,
      totalSec: d.totalSec || d.remainingSec || 0,
      startedAt: d.startedAt || Date.now(),
      finishedAt: null,
      reviewFilter: "all",
      omrChapter: "all",
      searchQuery: "",
      wsChapter: "all",
      trapOnly: false,
      drawerOpen: d.mode === "study",
      streak: 0,
      gradedOnce: {}
    };
    lastNavDir = "pop";
    lastFeedback = null;
    $("ws-search-input").value = "";
    $("ws-chapter-filter").value = "all";
    $("btn-ws-trap-filter").classList.remove("is-active-filter");
    $("ws-font-size").value = Storage.load().fontSize || "md";
    openWorkspace();
    showToast("Đã khôi phục bài làm dở!");
  }

  function getDeckQuestions(deckKey) {
    if (deckKey === "EX09") return MOCK_09_QUESTIONS;
    if (deckKey === "all") return BANK_QUESTIONS;
    return BANK_QUESTIONS.filter((q) => q.chapter === deckKey);
  }

  function startDeck(deckKey, mode) {
    const isExam = mode === "exam";
    if (deckKey === "all") {
      startSession({
        mode,
        title: `Toàn bộ ngân hàng Mạng máy tính (${BANK_QUESTIONS.length} câu)`,
        deckKey: "all",
        questionIds: BANK_QUESTIONS.map((q) => q.id),
        minutes: 120,
        shuffleQ: isExam,
        shuffleOpt: isExam
      });
      return;
    }
    const deck = DECKS.find((d) => d.key === deckKey);
    const qs = getDeckQuestions(deckKey);
    startSession({
      mode,
      title: deck ? deck.title : deckKey,
      deckKey,
      questionIds: qs.map((q) => q.id),
      minutes: deck ? deck.examMinutes : 30,
      shuffleQ: isExam,
      shuffleOpt: isExam
    });
  }

  function startRealExam(presetKey) {
    const chapters = ["C1", "C2", "C3", "C4", "C5"];
    if (presetKey === "std40" || presetKey === "adv60") {
      const perCh = presetKey === "std40" ? 8 : 12;
      const mins = presetKey === "std40" ? 45 : 60;
      const label = presetKey === "std40" ? "Đề chuẩn (40 câu)" : "Đề nâng cao (60 câu)";
      const picked = [];
      chapters.forEach((ch) => {
        const pool = shuffleArr(BANK_QUESTIONS.filter((q) => q.chapter === ch));
        picked.push(...pool.slice(0, perCh).map((q) => q.id));
      });
      startSession({
        mode: "exam",
        title: `Thi thật Toàn môn — ${label}`,
        deckKey: presetKey,
        questionIds: picked,
        minutes: mins,
        shuffleQ: true,
        shuffleOpt: true
      });
      return;
    }
    if (presetKey === "full250") {
      startSession({
        mode: "exam",
        title: `Thi thật Tổng lực Toàn môn (${BANK_QUESTIONS.length} câu)`,
        deckKey: "full250",
        questionIds: BANK_QUESTIONS.map((q) => q.id),
        minutes: 120,
        shuffleQ: true,
        shuffleOpt: true
      });
      return;
    }
    if (chapters.includes(presetKey) || presetKey === "EX09") {
      const deck = DECKS.find((d) => d.key === presetKey);
      const qs = getDeckQuestions(presetKey);
      startSession({
        mode: "exam",
        title: `Thi thật ${deck ? deck.title : presetKey} (${qs.length} câu)`,
        deckKey: `real_${presetKey}`,
        questionIds: qs.map((q) => q.id),
        minutes: deck ? deck.examMinutes : 35,
        shuffleQ: true,
        shuffleOpt: true
      });
    }
  }

  // ==================== WORKSPACE RENDER ====================
  function syncWorkspaceChrome() {
    if (!session) return;
    const viewEl = $("view-exam");
    const isExam = session.mode === "exam";
    viewEl.classList.toggle("is-study", session.mode === "study");
    viewEl.classList.toggle("is-exam", isExam);

    $("exam-title").textContent = session.title;
    const badge = $("exam-mode-badge");
    badge.textContent = MODE_LABELS[session.mode] || session.mode;
    badge.className = "badge " + (
      session.mode === "study" || session.mode === "review"
        ? "badge-green"
        : isExam
          ? "badge-amber"
          : ""
    );

    const showSubmit = isExam || session.mode === "practice";
    $("btn-submit-exam").classList.toggle("hidden", !showSubmit);
    $("btn-show-summary").classList.toggle("hidden", session.mode !== "review");
    $("review-filter-bar").classList.toggle("hidden", session.mode !== "review");
    $("exam-timer").classList.toggle("hidden", !isExam);
    $("exam-time-bar").classList.toggle("hidden", !isExam);
    $("btn-exam-fullscreen").classList.toggle("hidden", !isExam);
    $("exam-lock-notice").classList.toggle("hidden", !isExam);
    const autoBtn = $("btn-ws-autonext");
    if (autoBtn) {
      autoBtn.classList.toggle("hidden", !(isExam || session.mode === "practice"));
      syncAutoNextBtn();
    }

    const streakEl = $("streak-badge");
    if (streakEl) {
      const showStreak = session.mode === "practice" && (session.streak || 0) >= 2;
      streakEl.classList.toggle("hidden", !showStreak);
      if (showStreak) {
        streakEl.textContent = `🔥 Chuỗi ${session.streak}`;
        streakEl.classList.toggle("hot", session.streak >= 5);
      }
    }

    $("omr-chapter-tabs").querySelectorAll(".omr-tab").forEach((x) => {
      x.classList.toggle("active", x.getAttribute("data-ch") === session.omrChapter);
    });
    $("review-filter-bar").querySelectorAll("[data-rfilter]").forEach((x) => {
      x.classList.toggle("active", x.getAttribute("data-rfilter") === session.reviewFilter);
    });
  }

  function syncMobileOmrA11y() {
    const pane = $("pane-right");
    if (!pane) return;
    const isMobile = window.innerWidth <= 960;
    const isOpen = pane.classList.contains("open");
    if (isMobile && !isOpen) {
      pane.inert = true;
      pane.setAttribute("aria-hidden", "true");
    } else {
      pane.inert = false;
      pane.removeAttribute("aria-hidden");
    }
  }

  function resetMobileFilterToggle() {
    const tb = document.querySelector(".viewer-toolbar");
    const btn = $("btn-toggle-ws-filters");
    if (tb) tb.classList.remove("filters-open");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.classList.remove("is-active-filter");
    }
  }

  function openWorkspace() {
    switchView("view-exam");
    resetMobileFilterToggle();
    syncWorkspaceChrome();
    syncMobileOmrA11y();
    if (session.mode === "exam") startTimer();
    else stopTimer();
    renderWorkspace();
  }

  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    timerHandle = setInterval(() => {
      if (!session || session.mode !== "exam") return;
      session.remainingSec -= 1;
      updateTimerDisplay();
      if (session.remainingSec % 10 === 0) persistDraft();
      if (session.remainingSec <= 0) {
        stopTimer();
        showToast("Hết giờ! Hệ thống tự động nộp bài.");
        submitSession();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function updateTimerDisplay() {
    const el = $("exam-timer");
    el.textContent = formatTime(session.remainingSec);
    el.classList.toggle("warn", session.remainingSec <= 120);
    const barFill = $("exam-time-bar-fill");
    if (barFill) {
      const denom = Math.max(1, session.totalSec || session.remainingSec || 1);
      const pct = Math.max(0, Math.min(100, (session.remainingSec / denom) * 100));
      barFill.style.width = `${pct.toFixed(2)}%`;
      barFill.classList.toggle("warn", session.remainingSec <= 300 && session.remainingSec > 120);
      barFill.classList.toggle("danger", session.remainingSec <= 120);
    }
  }

  function renderWorkspace() {
    if (!session) return;
    syncWorkspaceChrome();
    const filteredIds = getFilteredIds(session);
    const hasFilter = (session.wsChapter && session.wsChapter !== "all") || session.trapOnly || (session.searchQuery && session.searchQuery.trim());

    $("ws-filter-banner").classList.toggle("hidden", !hasFilter);
    if (hasFilter) {
      $("ws-filter-info").textContent = `Đang hiển thị ${filteredIds.length} / ${session.questionIds.length} câu khớp bộ lọc.`;
    }

    if (filteredIds.length > 0 && session.currentIndex >= filteredIds.length) session.currentIndex = 0;
    if (session.currentIndex < 0) session.currentIndex = 0;

    const doneCount = session.questionIds.filter((id) => isQuestionAnswered(id, session)).length;
    $("exam-progress").textContent = `${doneCount}/${session.questionIds.length}`;
    $("omr-drawer-stats").textContent = `${doneCount}/${session.questionIds.length}`;
    $("mobile-drawer-progress").textContent = `${doneCount}/${session.questionIds.length}`;

    const wrap = $("question-card-wrap");
    const fsz = Storage.load().fontSize || "md";
    wrap.className = `question-card-wrap font-${fsz}`;

    if (!filteredIds.length) {
      wrap.innerHTML = `<div class="empty-state-card">Không tìm thấy câu hỏi nào khớp với từ khóa hoặc bộ lọc hiện tại.<br/><button class="btn btn-outline btn-sm" style="margin-top:12px;" type="button" id="btn-empty-reset">Xóa bộ lọc</button></div>`;
      $("btn-empty-reset").addEventListener("click", clearWsFilters);
      $("toolbar-q-label").innerHTML = `<strong>0 / 0</strong>`;
      $("btn-prev-q").disabled = true;
      $("btn-next-q").disabled = true;
      $("page-exp-drawer").classList.add("hidden");
      if ($("mobile-quick-opts")) $("mobile-quick-opts").innerHTML = "";
      renderOmr(filteredIds);
      return;
    }

    const qId = filteredIds[session.currentIndex];
    const q = Q_MAP[qId];
    const st = Storage.load();
    const isFlagged = st.flags.includes(qId);
    const hasNote = Boolean(st.notes[qId]);
    const answered = isQuestionAnswered(qId, session);
    const showSolution =
      session.mode === "study" ||
      session.mode === "review" ||
      (session.mode === "practice" && answered);

    $("toolbar-q-label").innerHTML = `<strong>Câu ${session.currentIndex + 1} / ${filteredIds.length}</strong>`;
    $("btn-prev-q").disabled = session.currentIndex <= 0;
    $("btn-next-q").disabled = session.currentIndex >= filteredIds.length - 1;

    const origIdx = session.questionIds.indexOf(qId) + 1;
    const opts = getOrderedOptions(q, session);
    const userOrigKey = session.answers[qId] || null;
    const bodyHtml = `<div class="options-list">` + opts.map((op) => {
      let cls = "option-row";
      let statusTxt = "";
      const isSelected = userOrigKey === op.origKey;
      const isCorrectOpt = op.origKey === q.correctKey;

      if (showSolution) {
        if (isCorrectOpt) {
          cls += " correct";
          statusTxt = session.mode === "study" ? "Đáp án chuẩn" : isSelected ? "✓ Bạn chọn đúng" : "✓ Đáp án đúng";
        } else if (isSelected && !isCorrectOpt) {
          cls += " wrong";
          statusTxt = "✗ Bạn chọn sai";
        }
      } else if (isSelected) {
        cls += " selected";
      }

      if (lastFeedback && lastFeedback.qId === qId && lastFeedback.origKey === op.origKey) {
        cls += lastFeedback.isCorrect ? " fx-correct-pop" : " fx-wrong-shake";
      }

      const disabledAttr = session.mode === "study" || session.mode === "review" ? "disabled" : "";
      return `
        <button type="button" class="${cls}" data-orig-key="${esc(op.origKey)}" ${disabledAttr}>
          <span class="option-key">${esc(op.displayKey)}</span>
          <span class="option-text">${esc(op.text)}</span>
          ${statusTxt ? `<span class="option-status">${esc(statusTxt)}</span>` : ""}
        </button>
      `;
    }).join("") + `</div>`;

    const animClass = lastNavDir === "next"
      ? "anim-next"
      : lastNavDir === "prev"
        ? "anim-prev"
        : lastNavDir === "pop"
          ? "anim-pop"
          : "";

    const isExamMode = session.mode === "exam";
    wrap.innerHTML = `
      <article class="question-card ${animClass}">
        <div class="q-meta-row">
          <div class="q-badges">
            <span class="q-id-pill">#${origIdx}${isExamMode ? "" : ` · ${esc(q.id)}`}</span>
            <span class="badge">${esc(q.chapter)}</span>
            ${isExamMode ? "" : `<span class="${getCategoryBadgeClass(q.category)}">${esc(q.categoryLabel || "Lý thuyết")}</span>`}
            ${!isExamMode && q.slideRef ? (showSolution
              ? `<button type="button" class="slide-ref-btn" data-open-doc-ch="${esc(q.chapter)}" data-open-doc-ref="${esc(q.slideRef)}" title="Mở đúng trang tài liệu gốc">📄 ${esc(q.slideRef)}</button>`
              : `<span class="badge badge-gray">${esc(q.slideRef)}</span>`) : ""}
            ${!isExamMode && q.trapNote ? `<span class="badge badge-red">Bẫy dễ nhầm</span>` : ""}
          </div>
          <div class="q-tools">
            <button type="button" id="btn-card-flag" class="icon-btn ${isFlagged ? "flagged" : ""}" title="Cắm cờ (F)">${isFlagged ? "⚑ Đã cắm cờ" : "⚐ Cắm cờ"}</button>
            <button type="button" id="btn-card-note" class="icon-btn ${hasNote ? "has-note" : ""}" title="Ghi chú (N)">${hasNote ? "✎ Sửa ghi chú" : "+ Ghi chú"}</button>
          </div>
        </div>
        <div class="q-stem">${esc(q.question)}</div>
        ${bodyHtml}
      </article>
    `;

    if (lastFeedback && lastFeedback.qId === qId && Fx) {
      const targetBtn = Array.from(wrap.querySelectorAll(".option-row[data-orig-key]"))
        .find((b) => b.getAttribute("data-orig-key") === lastFeedback.origKey);
      if (targetBtn) {
        if (lastFeedback.isCorrect) {
          Fx.burstSparkles(targetBtn, "green");
          if (session.mode === "practice" && session.streak >= 3) {
            Fx.floatPopup(targetBtn, `🔥 Combo x${session.streak}!`, "amber");
            Fx.burstConfetti({ intensity: "mini" });
            const streakBadge = $("streak-badge");
            if (streakBadge) {
              streakBadge.classList.remove("pop");
              void streakBadge.offsetWidth;
              streakBadge.classList.add("pop");
            }
          } else {
            Fx.floatPopup(targetBtn, "+1 Chính xác!", "green");
          }
        } else {
          Fx.floatPopup(targetBtn, "✗ Xem giải thích", "red");
        }
      }
    }
    lastNavDir = "none";
    lastFeedback = null;

    wrap.querySelectorAll(".option-row[data-orig-key]").forEach((btn) => {
      btn.addEventListener("click", () => selectAnswer(qId, btn.getAttribute("data-orig-key")));
    });
    $("btn-card-flag").addEventListener("click", () => {
      const flagged = Storage.toggleFlag(qId);
      showToast(flagged ? "Đã cắm cờ câu hỏi." : "Đã bỏ cắm cờ.");
      renderWorkspace();
    });
    $("btn-card-note").addEventListener("click", () => openNoteModal(qId));

    renderExplanationDrawer(q);
    renderOmr(filteredIds);
    renderMobileQuickBar(q, qId, isFlagged, showSolution);
  }

  function selectAnswer(qId, origKey) {
    if (!session || session.mode === "study" || session.mode === "review") return;
    const q = Q_MAP[qId];
    if (!q) return;

    clearAutoNext();
    session.answers[qId] = origKey;
    const autoOn = Boolean(Storage.load().autoNext);
    if (session.mode === "practice") {
      const isCorrect = origKey === q.correctKey;
      const firstTry = !session.gradedOnce || !session.gradedOnce[qId];
      if (!session.gradedOnce) session.gradedOnce = {};
      session.gradedOnce[qId] = true;

      if (isCorrect) {
        Storage.markMastered(qId);
        if (firstTry) session.streak = (session.streak || 0) + 1;
        haptic([15, 28, 18]);
      } else {
        Storage.recordMistake(qId);
        session.streak = 0;
        haptic([35, 25, 35]);
      }
      lastFeedback = { qId, origKey, isCorrect };
      session.drawerOpen = true;

      if (autoOn && isCorrect) {
        autoNextTimer = setTimeout(() => {
          autoNextTimer = null;
          if (!session || session.mode !== "practice") return;
          const ids = getFilteredIds(session);
          if (ids[session.currentIndex] === qId && session.currentIndex < ids.length - 1) {
            stepQuestion(1);
          }
        }, 720);
      }
    } else if (session.mode === "exam") {
      haptic(12);
      if (autoOn) {
        autoNextTimer = setTimeout(() => {
          autoNextTimer = null;
          if (!session || session.mode !== "exam") return;
          const ids = getFilteredIds(session);
          if (ids[session.currentIndex] === qId && session.currentIndex < ids.length - 1) {
            stepQuestion(1);
          }
        }, 280);
      }
    }
    lastNavDir = "none";
    persistDraft();
    renderWorkspace();
  }

  function renderExplanationDrawer(q) {
    const canShow = session.mode !== "exam";
    const toggleBtn = $("btn-toggle-page-exp");
    const drawer = $("page-exp-drawer");
    const content = $("page-exp-content");

    if (!canShow) {
      toggleBtn.disabled = true;
      $("page-exp-btn-icon").textContent = "🔒";
      $("page-exp-btn-label").textContent = "Đáp án khóa trong chế độ Thi thử (Nộp bài để xem)";
      drawer.classList.add("hidden");
      toggleBtn.classList.remove("open");
      return;
    }

    toggleBtn.disabled = false;
    const finalOpen = Boolean(session.drawerOpen);
    drawer.classList.toggle("hidden", !finalOpen);
    toggleBtn.classList.toggle("open", finalOpen);
    $("page-exp-btn-icon").textContent = finalOpen ? "▼" : "▲";
    $("page-exp-btn-label").textContent = finalOpen ? "Ẩn đáp án & Giải thích" : "Hiện đáp án & Giải thích";

    if (!finalOpen) return;

    const note = Storage.load().notes[q.id];
    const dispKey = getCorrectDisplayKey(q, session);
    const ansLabel = `${dispKey}. ${q.correctText}`;
    const docInfo = SLIDES[q.chapter];
    const refPages = parseSlidePages(q.slideRef, q.chapter);
    const firstPage = refPages[0] || 1;

    content.innerHTML = `
      <div class="exp-box exp-box-ans">✓ Đáp án chính xác: ${esc(ansLabel)}</div>
      <div class="exp-box exp-box-desc"><strong>Giải thích chi tiết${q.slideRef ? ` (${esc(q.slideRef)})` : ""}:</strong> ${esc(q.explanation)}</div>
      ${docInfo && q.slideRef ? `
        <div class="exp-doc-actions">
          <button type="button" class="btn btn-outline btn-xs slide-ref-btn" data-open-doc-ch="${esc(q.chapter)}" data-open-doc-ref="${esc(q.slideRef)}">📄 Xem vị trí tài liệu gốc (${esc(q.slideRef)})</button>
          <a class="btn btn-outline btn-xs" href="${esc(docInfo.file)}#page=${firstPage}" target="_blank" rel="noopener">Mở PDF trang ${firstPage} &#8599;</a>
        </div>
      ` : ""}
      ${q.trapNote ? `<div class="exp-box exp-box-trap"><strong>⚠ Bẫy dễ nhầm:</strong> ${esc(q.trapNote)}</div>` : ""}
      ${note ? `<div class="exp-box exp-box-note"><strong>✎ Ghi chú của bạn:</strong> ${esc(note)}</div>` : ""}
    `;
  }

  function renderOmr(filteredIds) {
    const st = Storage.load();
    const listEl = $("omr-list");
    const activeId = filteredIds[session.currentIndex];

    const omrIds = filteredIds.filter((id) => {
      const q = Q_MAP[id];
      if (!q) return false;
      if (session.omrChapter !== "all" && q.chapter !== session.omrChapter) return false;
      if (session.mode === "review") {
        if (session.reviewFilter === "wrong") return isQuestionAnswered(id, session) && !isQuestionCorrect(id, session);
        if (session.reviewFilter === "correct") return isQuestionCorrect(id, session);
        if (session.reviewFilter === "skipped") return !isQuestionAnswered(id, session);
        if (session.reviewFilter === "flagged") return st.flags.includes(id);
      }
      return true;
    });

    if (!omrIds.length) {
      listEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#64748b;font-size:12px;padding:16px;">Không có câu nào.</div>`;
      return;
    }

    listEl.innerHTML = omrIds.map((id) => {
      const q = Q_MAP[id];
      const fIdx = filteredIds.indexOf(id);
      const origNum = session.questionIds.indexOf(id) + 1;
      const cls = ["omr-q-chip"];
      if (id === activeId) cls.push("active-q");
      if (st.flags.includes(id)) cls.push("flagged");

      if (session.mode === "exam") {
        if (isQuestionAnswered(id, session)) cls.push("answered");
      } else if (session.mode === "practice" || session.mode === "review") {
        if (isQuestionAnswered(id, session)) {
          cls.push(isQuestionCorrect(id, session) ? "is-correct" : "is-wrong");
        }
      } else if (session.mode === "study") {
        cls.push("answered");
      }

      const flagMark = st.flags.includes(id) ? `<span class="omr-chip-flag">⚑</span>` : "";
      const trapMark = session.mode !== "exam" && q.trapNote ? `<span class="omr-chip-trap">•</span>` : "";
      return `<button type="button" class="${cls.join(" ")}" data-jump-idx="${fIdx}">${origNum}${flagMark}${trapMark}</button>`;
    }).join("");

    listEl.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = Number(btn.getAttribute("data-jump-idx"));
        lastNavDir = nextIdx > session.currentIndex ? "next" : nextIdx < session.currentIndex ? "prev" : "none";
        session.currentIndex = nextIdx;
        if (session.mode === "study" || session.mode === "review") session.drawerOpen = true;
        else if (session.mode === "practice") session.drawerOpen = isQuestionAnswered(filteredIds[session.currentIndex], session);
        closeMobileOmr();
        persistDraft();
        renderWorkspace();
      });
    });
  }

  function renderMobileQuickBar(q, qId, isFlagged, showSolution) {
    const filteredIds = getFilteredIds(session);
    $("mobile-current-q-label").textContent = `Câu ${session.currentIndex + 1}`;
    $("btn-mobile-q-prev").disabled = session.currentIndex <= 0;
    $("btn-mobile-q-next").disabled = session.currentIndex >= filteredIds.length - 1;
    $("btn-mobile-q-flag").classList.toggle("flagged", isFlagged);

    const optsEl = $("mobile-quick-opts");
    if (!optsEl) return;
    const opts = getOrderedOptions(q, session);
    const userOrig = session.answers[qId];
    optsEl.innerHTML = opts.map((op) => {
      let cls = "opt-btn";
      if (showSolution) {
        if (op.origKey === q.correctKey) cls += " correct";
        else if (userOrig === op.origKey) cls += " wrong";
      } else if (userOrig === op.origKey) {
        cls += " selected";
      }
      return `<button type="button" class="${cls}" data-mob-orig="${esc(op.origKey)}">${esc(op.displayKey)}</button>`;
    }).join("");

    optsEl.querySelectorAll("[data-mob-orig]").forEach((b) => {
      b.addEventListener("click", () => selectAnswer(qId, b.getAttribute("data-mob-orig")));
    });
  }

  function clearWsFilters() {
    if (!session) return;
    session.searchQuery = "";
    session.wsChapter = "all";
    session.trapOnly = false;
    session.currentIndex = 0;
    $("ws-search-input").value = "";
    $("ws-chapter-filter").value = "all";
    $("btn-ws-trap-filter").classList.remove("is-active-filter");
    resetMobileFilterToggle();
    renderWorkspace();
  }

  function stepQuestion(delta) {
    if (!session) return;
    clearAutoNext();
    const ids = getFilteredIds(session);
    if (!ids.length) return;
    const next = Math.max(0, Math.min(ids.length - 1, session.currentIndex + delta));
    if (next === session.currentIndex) return;
    lastNavDir = delta > 0 ? "next" : "prev";
    session.currentIndex = next;
    const nextId = ids[next];
    if (session.mode === "study" || session.mode === "review") session.drawerOpen = true;
    else if (session.mode === "practice") session.drawerOpen = isQuestionAnswered(nextId, session);
    persistDraft();
    renderWorkspace();
    $("question-scroll").scrollTop = 0;
  }

  function requestSubmitSession() {
    if (!session) return;
    if (session.mode === "exam") {
      const total = session.questionIds.length;
      const skipped = session.questionIds.filter((id) => !isQuestionAnswered(id, session)).length;
      if (skipped > 0) {
        openConfirmModal(
          "Xác nhận nộp bài",
          `Bạn còn ${skipped}/${total} câu chưa trả lời. Bạn có chắc muốn nộp bài và chấm điểm ngay?`,
          () => submitSession()
        );
        return;
      }
    }
    submitSession();
  }

  function submitSession() {
    if (!session) return;
    clearAutoNext();
    stopTimer();
    const total = session.questionIds.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const chStats = {};

    session.questionIds.forEach((id) => {
      const q = Q_MAP[id];
      if (!chStats[q.chapter]) chStats[q.chapter] = { correct: 0, total: 0 };
      chStats[q.chapter].total += 1;
      if (!isQuestionAnswered(id, session)) {
        skipped += 1;
      } else if (isQuestionCorrect(id, session)) {
        correct += 1;
        chStats[q.chapter].correct += 1;
        Storage.markMastered(id);
      } else {
        wrong += 1;
        Storage.recordMistake(id);
      }
    });

    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const score10 = total ? (correct / total) * 10 : 0;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const submittedMode = session.mode;

    Storage.addHistory({
      id: `H-${Date.now()}`,
      title: session.title,
      mode: submittedMode,
      date: new Date().toISOString(),
      correct,
      total,
      score10,
      chapterStats: chStats,
      durationSec
    });
    Storage.clearDraft();

    $("res-correct-raw").textContent = `${correct}/${total}`;
    $("res-wrong-raw").textContent = `Sai: ${wrong} · Bỏ trống: ${skipped}`;
    $("res-duration").textContent = formatTime(durationSec);
    $("res-mode-label").textContent = MODE_LABELS[submittedMode] || submittedMode;

    const gradeBanner = $("res-grade-banner");
    if (gradeBanner) {
      let letter = "F";
      let desc = "Chưa đạt — cần ôn lại";
      let cls = "grade-fail";
      if (score10 >= 8.5) { letter = "A"; desc = "Xuất sắc"; cls = "grade-great"; }
      else if (score10 >= 8.0) { letter = "B+"; desc = "Giỏi"; cls = "grade-great"; }
      else if (score10 >= 7.0) { letter = "B"; desc = "Khá giỏi"; cls = "grade-pass"; }
      else if (score10 >= 6.5) { letter = "C+"; desc = "Khá"; cls = "grade-pass"; }
      else if (score10 >= 5.5) { letter = "C"; desc = "Trung bình khá"; cls = "grade-pass"; }
      else if (score10 >= 5.0) { letter = "D+"; desc = "Đạt"; cls = "grade-pass"; }
      else if (score10 >= 4.0) { letter = "D"; desc = "Đạt (Trung bình yếu)"; cls = "grade-pass"; }
      const status = score10 >= 4.0 ? "ĐẠT" : "CHƯA ĐẠT";
      gradeBanner.className = `res-grade-banner ${cls}`;
      gradeBanner.textContent = `${status} · Điểm chữ: ${letter} (${desc})`;
    }

    $("res-chapter-tbody").innerHTML = ["C1", "C2", "C3", "C4", "C5"]
      .filter((ch) => chStats[ch])
      .map((ch) => {
        const s = chStats[ch];
        const p = Math.round((s.correct / s.total) * 100);
        return `<tr><td><strong>${esc(CH_NAMES[ch])}</strong></td><td class="mono-text">${s.correct}/${s.total}</td><td class="mono-text">${p}%</td></tr>`;
      }).join("");

    $("res-note").textContent =
      wrong > 0
        ? `Đã tự động lưu ${wrong} câu sai vào Sổ tay câu sai để bạn luyện lại bất cứ lúc nào.`
        : skipped === total
          ? "Bạn chưa trả lời câu nào. Hãy xem lại đáp án & giải thích hoặc làm lại đề nhé!"
          : "Xuất sắc! Bạn không mắc lỗi sai nào ở các câu đã trả lời.";

    session.mode = "review";
    session.reviewFilter = "all";
    session.omrChapter = "all";
    session.drawerOpen = true;
    session.finishedAt = Date.now();
    lastNavDir = "pop";
    syncWorkspaceChrome();
    openModal("modal-result");
    renderWorkspace();

    if (Fx) {
      Fx.animateNumber($("res-score-10"), score10, { decimals: 1, duration: 700 });
      Fx.animateNumber($("res-total-pct"), pct, { decimals: 0, suffix: "% đúng", duration: 680 });
      Fx.attachTilt(document.querySelectorAll("#modal-result .score-card"), { maxAngle: 8, liftZ: 5 });
      if (score10 >= 7.0) Fx.burstConfetti({ intensity: "high" });
      else if (score10 >= 5.0) Fx.burstConfetti({ intensity: "medium" });
    } else {
      $("res-score-10").textContent = score10.toFixed(1);
      $("res-total-pct").textContent = `${pct}% đúng`;
    }
  }

  function openMobileOmr() {
    $("pane-right").classList.add("open");
    $("mobile-omr-backdrop").classList.remove("hidden");
    syncMobileOmrA11y();
  }
  function closeMobileOmr() {
    const pane = $("pane-right");
    if (pane) pane.classList.remove("open");
    const bd = $("mobile-omr-backdrop");
    if (bd) bd.classList.add("hidden");
    syncMobileOmrA11y();
  }

  // ==================== NOTE MODAL ====================
  function openNoteModal(qId) {
    noteTargetId = qId;
    const q = Q_MAP[qId];
    $("note-modal-title").textContent = `Ghi chú — ${qId} (${q ? q.chapter : ""})`;
    $("note-textarea").value = Storage.load().notes[qId] || "";
    openModal("modal-note");
    setTimeout(() => $("note-textarea").focus(), 40);
  }

  // ==================== FLASHCARDS ====================
  function buildFlashcardDeck(doShuffle = false) {
    const ch = $("fc-chapter-filter").value;
    const status = $("fc-status-filter").value;
    const learned = Storage.load().learnedCards;
    let items = FLASHCARDS.filter((c) => {
      if (ch !== "all" && c.chapter !== ch) return false;
      const isL = learned.includes(c.id);
      if (status === "learned" && !isL) return false;
      if (status === "unlearned" && isL) return false;
      return true;
    });
    if (doShuffle) items = shuffleArr(items);
    fcDeck = items;
    fcIndex = 0;
    fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    const learned = Storage.load().learnedCards;
    $("fc-progress-badge").textContent = `Đã thuộc: ${learned.length}/${FLASHCARDS.length}`;
    const cardEl = $("flashcard");
    if (!fcDeck.length) {
      cardEl.classList.remove("is-learned", "is-flipped");
      $("fc-topic").textContent = "Trống";
      $("fc-front-text").textContent = "Không có thẻ nào khớp bộ lọc hiện tại.";
      $("fc-hint-text").textContent = "Hãy đổi bộ lọc hoặc bấm Đặt lại.";
      $("fc-back-topic").textContent = "Trống";
      $("fc-back-text").textContent = "Không có thẻ nào để lật.";
      $("fc-keywords").textContent = "";
      $("fc-trap").classList.add("hidden");
      $("fc-counter").textContent = "0 / 0";
      $("btn-fc-learned").disabled = true;
      return;
    }

    $("btn-fc-learned").disabled = false;
    const c = fcDeck[fcIndex];
    const isL = learned.includes(c.id);
    cardEl.classList.toggle("is-learned", isL);
    cardEl.classList.toggle("is-flipped", fcFlipped);

    if (lastFcNavDir === "next" || lastFcNavDir === "prev") {
      cardEl.classList.remove("fc-anim-next", "fc-anim-prev");
      void cardEl.offsetWidth;
      cardEl.classList.add(lastFcNavDir === "next" ? "fc-anim-next" : "fc-anim-prev");
      lastFcNavDir = "none";
    }

    $("fc-topic").textContent = `${c.chapter} · ${c.topic}`;
    $("fc-front-text").textContent = c.front;
    $("fc-hint-text").textContent = c.hint || "";
    $("fc-back-topic").textContent = `${c.chapter} · Tóm tắt chuẩn bài giảng`;
    $("fc-back-text").textContent = c.back;
    $("fc-keywords").textContent = `Từ khóa / Công thức: ${c.keywords}`;
    if (c.trap) {
      $("fc-trap").textContent = `⚠ Bẫy: ${c.trap}`;
      $("fc-trap").classList.remove("hidden");
    } else {
      $("fc-trap").classList.add("hidden");
    }

    $("btn-fc-learned").textContent = isL ? "✓ Đã thuộc (Bỏ đánh dấu)" : "✓ Đánh dấu đã thuộc";
    $("btn-fc-prev").disabled = fcIndex <= 0;
    $("btn-fc-next").disabled = fcIndex >= fcDeck.length - 1;
    $("fc-counter").textContent = `${fcIndex + 1} / ${fcDeck.length}`;
  }

  // ==================== THEORY BANK ====================
  function renderTheory() {
    const query = $("theory-search-input").value.trim().toLowerCase();
    const qAscii = Search.stripAccents(query);
    const filtered = THEORY.filter((t) => {
      if (!qAscii) return true;
      const hay = Search.stripAccents(`${t.chapter} ${t.title} ${t.summary}`.toLowerCase());
      return hay.includes(qAscii);
    });

    if (filtered.length && !filtered.some((t) => t.id === activeTheoryId)) {
      activeTheoryId = filtered[0].id;
    }

    const sidebar = $("theory-sidebar");
    let lastCh = "";
    sidebar.innerHTML = filtered.length
      ? filtered.map((t) => {
          let head = "";
          if (t.chapter !== lastCh) {
            lastCh = t.chapter;
            head = `<div class="grammar-nav-group">${esc(CH_NAMES[t.chapter] || t.chapter)}</div>`;
          }
          return `${head}<button type="button" class="grammar-nav-item ${t.id === activeTheoryId ? "active" : ""}" data-tid="${esc(t.id)}">${esc(t.title)}</button>`;
        }).join("")
      : `<div style="padding:14px;color:#64748b;font-size:13px;">Không tìm thấy chuyên đề.</div>`;

    sidebar.querySelectorAll("[data-tid]").forEach((b) => {
      b.addEventListener("click", () => {
        activeTheoryId = b.getAttribute("data-tid");
        renderTheory();
      });
    });

    const cur = THEORY.find((t) => t.id === activeTheoryId);
    const content = $("theory-content");
    if (!cur) {
      content.innerHTML = `<p class="muted-small">Chọn một chuyên đề ở cột bên trái.</p>`;
      return;
    }

    const quizHtml = cur.quiz
      ? `
        <div class="grammar-q-card">
          <div class="grammar-q-text">Kiểm tra nhanh: ${esc(cur.quiz.q)}</div>
          <div class="grammar-opts">
            ${cur.quiz.opts.map((o, i) => `<button type="button" class="grammar-opt-btn" data-tquiz="${i}"><strong>${["A","B","C","D"][i]}.</strong> ${esc(o)}</button>`).join("")}
          </div>
          <div id="theory-quiz-exp" class="grammar-exp hidden"></div>
        </div>
      `
      : "";

    content.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <span class="badge">${esc(CH_NAMES[cur.chapter] || cur.chapter)}</span>
        <button type="button" class="slide-ref-btn" data-open-doc-ch="${esc(cur.chapter)}" data-open-doc-ref="Slide 1">📄 Xem PDF gốc ${esc(cur.chapter)}</button>
      </div>
      <h2>${esc(cur.title)}</h2>
      <div class="grammar-summary">${esc(cur.summary)}</div>
      <div class="theory-body">${cur.html}</div>
      ${quizHtml}
    `;

    if (cur.quiz) {
      content.querySelectorAll("[data-tquiz]").forEach((b) => {
        b.addEventListener("click", () => {
          const picked = Number(b.getAttribute("data-tquiz"));
          content.querySelectorAll("[data-tquiz]").forEach((x, idx) => {
            x.classList.remove("correct", "wrong");
            if (idx === cur.quiz.ans) x.classList.add("correct");
            else if (idx === picked) x.classList.add("wrong");
          });
          const expEl = $("theory-quiz-exp");
          const isOk = picked === cur.quiz.ans;
          expEl.textContent = (isOk ? "✓ Chính xác! " : "✗ Chưa đúng! ") + cur.quiz.exp;
          expEl.classList.remove("hidden");
          if (isOk && Fx) {
            Fx.burstSparkles(b, "green");
            Fx.floatPopup(b, "+Chính xác!", "green");
          }
        });
      });
    }
  }

  // ==================== TRAPS & CALCULATIONS ====================
  function renderTraps() {
    const traps = ALL_QUESTIONS.filter((q) => Boolean(q.trapNote));
    const calcs = ALL_QUESTIONS.filter((q) => q.category === "calc");
    $("count-traps-ai").textContent = traps.length;
    $("count-traps-quirks").textContent = calcs.length;
    $("tab-traps-ai").classList.toggle("active", activeTrapTab === "traps");
    $("tab-traps-quirks").classList.toggle("active", activeTrapTab === "calc");

    const items = activeTrapTab === "traps" ? traps : calcs;
    $("traps-list").innerHTML = items.map((q, idx) => `
      <article class="mistake-item" style="--stagger-i:${idx};">
        <div class="mistake-meta">
          <div class="mistake-head-tags">
            <span class="q-id-pill">${esc(q.id)}</span>
            <span class="badge">${esc(q.chapter)}</span>
            <span class="${getCategoryBadgeClass(q.category)}">${esc(q.categoryLabel)}</span>
            ${q.slideRef ? `<button type="button" class="slide-ref-btn" data-open-doc-ch="${esc(q.chapter)}" data-open-doc-ref="${esc(q.slideRef)}">📄 ${esc(q.slideRef)}</button>` : ""}
          </div>
          <div class="mistake-q">${esc(q.question)}</div>
          <div class="mistake-ans">Đáp án chuẩn: ${esc(q.correctKey + ". ")}${esc(q.correctText)}</div>
          ${q.trapNote ? `<div class="exp-box exp-box-trap"><strong>⚠ Bẫy dễ nhầm:</strong> ${esc(q.trapNote)}</div>` : ""}
        </div>
        <div class="mistake-actions">
          <button type="button" class="btn btn-outline btn-xs" data-study-one="${esc(q.id)}">Xem giải thích</button>
          <button type="button" class="btn btn-primary btn-xs" data-practice-one="${esc(q.id)}">Luyện câu này</button>
        </div>
      </article>
    `).join("");

    bindJumpButtons($("traps-list"), items.map((q) => q.id));
  }

  // ==================== MISTAKES / FLAGS / NOTES ====================
  function renderMistakes() {
    const st = Storage.load();
    const ch = $("mistake-filter-chapter").value;
    const matchCh = (id) => Q_MAP[id] && (ch === "all" || Q_MAP[id].chapter === ch);

    const mIds = Object.keys(st.mistakes).filter(matchCh).sort((a, b) => st.mistakes[b].wrongCount - st.mistakes[a].wrongCount);
    const fIds = st.flags.filter(matchCh);
    const nIds = Object.keys(st.notes).filter(matchCh);

    $("mcount-mistakes").textContent = mIds.length;
    $("mcount-flags").textContent = fIds.length;
    $("mcount-notes").textContent = nIds.length;

    document.querySelectorAll("[data-mtab]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-mtab") === activeMistakeTab);
    });

    const targetIds = activeMistakeTab === "mistakes" ? mIds : activeMistakeTab === "flags" ? fIds : nIds;
    $("btn-practice-mistakes").disabled = mIds.length === 0;

    if (!targetIds.length) {
      $("mistakes-list").innerHTML = `<div class="empty-state-card">Chưa có câu hỏi nào trong mục này.</div>`;
      return;
    }

    $("mistakes-list").innerHTML = targetIds.map((id, idx) => {
      const q = Q_MAP[id];
      const wInfo = st.mistakes[id];
      const note = st.notes[id];
      return `
        <article class="mistake-item" style="--stagger-i:${idx};">
          <div class="mistake-meta">
            <div class="mistake-head-tags">
              <span class="q-id-pill">${esc(q.id)}</span>
              <span class="badge">${esc(q.chapter)}</span>
              ${q.slideRef ? `<button type="button" class="slide-ref-btn" data-open-doc-ch="${esc(q.chapter)}" data-open-doc-ref="${esc(q.slideRef)}">📄 ${esc(q.slideRef)}</button>` : ""}
              ${wInfo ? `<span class="badge badge-red">Sai ${wInfo.wrongCount} lần</span>` : ""}
              ${st.flags.includes(id) ? `<span class="badge badge-amber">⚑ Cắm cờ</span>` : ""}
            </div>
            <div class="mistake-q">${esc(q.question)}</div>
            <div class="mistake-ans">Đáp án: ${esc(q.correctKey + ". ")}${esc(q.correctText)}</div>
            ${note ? `<div class="mistake-note-preview"><strong>Ghi chú:</strong> ${esc(note)}</div>` : ""}
          </div>
          <div class="mistake-actions">
            <button type="button" class="btn btn-outline btn-xs" data-study-one="${esc(q.id)}">Xem lại</button>
            <button type="button" class="btn btn-outline btn-xs" data-edit-note="${esc(q.id)}">Sửa ghi chú</button>
            ${activeMistakeTab === "mistakes" ? `<button type="button" class="btn btn-outline btn-xs" data-remove-mistake="${esc(q.id)}">Đã nắm vững</button>` : ""}
            ${activeMistakeTab === "flags" ? `<button type="button" class="btn btn-outline btn-xs" data-unflag="${esc(q.id)}">Bỏ cờ</button>` : ""}
          </div>
        </article>
      `;
    }).join("");

    bindJumpButtons($("mistakes-list"), targetIds);
    $("mistakes-list").querySelectorAll("[data-edit-note]").forEach((b) => {
      b.addEventListener("click", () => openNoteModal(b.getAttribute("data-edit-note")));
    });
    $("mistakes-list").querySelectorAll("[data-remove-mistake]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-remove-mistake");
        if (Fx) {
          Fx.burstSparkles(b, "green");
          Fx.floatPopup(b, "✓ Đã nắm vững!", "green");
        }
        Storage.removeMistake(id);
        Storage.markMastered(id);
        showToast("Đã chuyển câu hỏi sang Đã nắm vững!");
        setTimeout(() => renderMistakes(), 140);
      });
    });
    $("mistakes-list").querySelectorAll("[data-unflag]").forEach((b) => {
      b.addEventListener("click", () => {
        Storage.toggleFlag(b.getAttribute("data-unflag"));
        renderMistakes();
      });
    });
  }

  function bindJumpButtons(container, idList) {
    container.querySelectorAll("[data-study-one]").forEach((b) => {
      b.addEventListener("click", () => {
        const targetId = b.getAttribute("data-study-one");
        const idx = Math.max(0, idList.indexOf(targetId));
        startSession({
          mode: "study",
          title: "Xem lại danh sách câu hỏi",
          deckKey: "review_list",
          questionIds: idList,
          initialIndex: idx
        });
      });
    });
    container.querySelectorAll("[data-practice-one]").forEach((b) => {
      b.addEventListener("click", () => {
        const targetId = b.getAttribute("data-practice-one");
        const idx = Math.max(0, idList.indexOf(targetId));
        startSession({
          mode: "practice",
          title: activeTrapTab === "calc" ? "Luyện bài tập tính toán" : "Luyện bộ câu bẫy dễ nhầm",
          deckKey: "traps",
          questionIds: idList,
          initialIndex: idx
        });
      });
    });
  }

  // ==================== WIRE ALL EVENTS ====================
  function bindEvents() {
    $("btn-open-flashcards").addEventListener("click", () => {
      buildFlashcardDeck(false);
      switchView("view-flashcard");
    });
    $("btn-open-theory").addEventListener("click", () => {
      renderTheory();
      switchView("view-theory");
    });
    $("btn-open-traps").addEventListener("click", () => {
      renderTraps();
      switchView("view-traps");
    });
    $("btn-open-mistakes").addEventListener("click", () => {
      renderMistakes();
      switchView("view-mistakes");
    });
    $("btn-open-real-exam").addEventListener("click", () => openModal("modal-real-exam"));
    $("btn-study-all").addEventListener("click", () => startDeck("all", "study"));
    $("btn-open-stats").addEventListener("click", () => openModal("modal-stats"));
    $("btn-open-docs").addEventListener("click", () => openDocViewer({ chapter: "C1", page: 1 }));

    // Real-exam modal preset & chapter triggers
    $("modal-real-exam").addEventListener("click", (e) => {
      const pBtn = e.target.closest("[data-real-preset]");
      if (pBtn) {
        closeModal("modal-real-exam");
        startRealExam(pBtn.getAttribute("data-real-preset"));
        return;
      }
      const cBtn = e.target.closest("[data-real-ch]");
      if (cBtn) {
        closeModal("modal-real-exam");
        startRealExam(cBtn.getAttribute("data-real-ch"));
      }
    });

    // Safe fullscreen toggle for real exam
    $("btn-exam-fullscreen").addEventListener("click", () => {
      try {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen && document.exitFullscreen().catch(() => {});
        }
      } catch (_) {}
    });

    // Delegated exact-page slide viewer triggers across all views
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-doc-ch]");
      if (btn) {
        openDocViewer({
          chapter: btn.getAttribute("data-open-doc-ch"),
          slideRef: btn.getAttribute("data-open-doc-ref") || ""
        });
        return;
      }
      const pill = e.target.closest("[data-doc-jump]");
      if (pill) {
        docState.page = Number(pill.getAttribute("data-doc-jump")) || 1;
        renderDocViewer();
      }
    });

    // Document viewer controls
    $("doc-chapter-select").addEventListener("change", (e) => {
      docState.chapter = e.target.value;
      docState.page = 1;
      docState.refPages = [];
      renderDocViewer();
    });
    $("btn-doc-tab-pdf").addEventListener("click", () => {
      docState.mode = "pdf";
      renderDocViewer();
    });
    $("btn-doc-tab-text").addEventListener("click", () => {
      docState.mode = "text";
      renderDocViewer();
    });
    $("btn-doc-prev").addEventListener("click", () => {
      if (docState.page > 1) {
        docState.page -= 1;
        renderDocViewer();
      }
    });
    $("btn-doc-next").addEventListener("click", () => {
      const info = SLIDES[docState.chapter];
      if (info && docState.page < info.total) {
        docState.page += 1;
        renderDocViewer();
      }
    });
    $("doc-page-input").addEventListener("change", (e) => {
      const info = SLIDES[docState.chapter];
      const maxP = info ? info.total : 1;
      docState.page = Math.max(1, Math.min(maxP, Number(e.target.value) || 1));
      renderDocViewer();
    });

    $("btn-resume-draft").addEventListener("click", resumeDraft);
    $("btn-discard-draft").addEventListener("click", () => {
      Storage.clearDraft();
      renderDashboard();
      showToast("Đã hủy bài làm nháp.");
    });

    $("test-cards-container").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-start-deck]");
      if (!btn) return;
      startDeck(btn.getAttribute("data-start-deck"), btn.getAttribute("data-start-mode"));
    });

    $("chapter-stats-tbody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-practice-ch]");
      if (!btn) return;
      const ch = btn.getAttribute("data-practice-ch");
      closeModal("modal-stats");
      startSession({
        mode: "practice",
        title: CH_NAMES[ch],
        deckKey: ch,
        questionIds: ALL_QUESTIONS.filter((q) => q.chapter === ch).map((q) => q.id)
      });
    });

    $("btn-export-data").addEventListener("click", () => {
      Storage.exportJson();
      showToast("Đã tải tệp sao lưu tiến độ (.json).");
    });
    $("btn-import-data").addEventListener("click", () => $("file-import-input").click());
    $("file-import-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const res = Storage.importJson(String(reader.result || ""));
        showToast(res.message);
        renderDashboard();
        e.target.value = "";
      };
      reader.readAsText(file, "utf-8");
    });

    $("btn-open-builder").addEventListener("click", () => openModal("modal-builder"));
    $("btn-start-custom").addEventListener("click", () => {
      const mode = $("builder-mode").value;
      const category = $("builder-category").value;
      const chs = Array.from(document.querySelectorAll(".builder-ch:checked")).map((c) => c.value);
      if (!chs.length) {
        showToast("Vui lòng chọn ít nhất 1 chương!");
        return;
      }
      const count = Number($("builder-count").value);
      const minutes = Number($("builder-minutes").value) || 30;
      const shuffleQ = $("builder-shuffle-q").checked;
      const shuffleOpt = $("builder-shuffle-opt").checked;
      const trapOnly = $("builder-trap-only").checked;

      let pool = ALL_QUESTIONS.filter((q) => chs.includes(q.chapter));
      if (category && category !== "all") pool = pool.filter((q) => q.category === category);
      if (trapOnly) pool = pool.filter((q) => Boolean(q.trapNote));
      if (!pool.length) {
        showToast("Không có câu hỏi khớp bộ lọc tùy chỉnh!");
        return;
      }
      if (shuffleQ) pool = shuffleArr(pool);
      const picked = pool.slice(0, Math.min(count, pool.length));
      closeModal("modal-builder");
      startSession({
        mode,
        title: `Đề tùy chỉnh (${chs.join(", ")} · ${picked.length} câu)`,
        deckKey: "custom",
        questionIds: picked.map((q) => q.id),
        minutes,
        shuffleQ: false,
        shuffleOpt
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const mId = el.getAttribute("data-close-modal");
        if (mId === "modal-confirm") pendingConfirmAction = null;
        if (mId === "modal-doc") $("doc-pdf-wrap").innerHTML = "";
        closeModal(mId);
      });
    });
    $("btn-confirm-ok").addEventListener("click", () => {
      const fn = pendingConfirmAction;
      pendingConfirmAction = null;
      closeModal("modal-confirm");
      if (fn) fn();
    });

    $("btn-exit-exam").addEventListener("click", () => {
      if (session && session.mode === "exam") {
        openConfirmModal(
          "Rời phòng thi?",
          `Bạn đang trong phòng thi (còn ${formatTime(session.remainingSec)}). Thoát ra hệ thống sẽ lưu nháp để bạn quay lại thi tiếp. Bạn muốn thoát?`,
          () => {
            persistDraft();
            closeMobileOmr();
            if (document.fullscreenElement) {
              try { document.exitFullscreen().catch(() => {}); } catch (_) {}
            }
            renderDashboard();
            switchView("view-dashboard");
          }
        );
        return;
      }
      persistDraft();
      closeMobileOmr();
      renderDashboard();
      switchView("view-dashboard");
    });
    $("btn-submit-exam").addEventListener("click", requestSubmitSession);
    $("btn-show-summary").addEventListener("click", () => openModal("modal-result"));
    $("btn-result-to-dash").addEventListener("click", () => {
      closeModal("modal-result");
      closeMobileOmr();
      renderDashboard();
      switchView("view-dashboard");
    });
    $("btn-result-review").addEventListener("click", () => {
      closeModal("modal-result");
      lastNavDir = "pop";
      session.currentIndex = 0;
      session.drawerOpen = true;
      renderWorkspace();
    });

    $("btn-prev-q").addEventListener("click", () => stepQuestion(-1));
    $("btn-next-q").addEventListener("click", () => stepQuestion(1));
    $("btn-toggle-page-exp").addEventListener("click", () => {
      if (!session || session.mode === "exam") return;
      session.drawerOpen = !session.drawerOpen;
      renderWorkspace();
    });

    $("ws-search-input").addEventListener("input", (e) => {
      if (!session) return;
      session.searchQuery = e.target.value;
      session.currentIndex = 0;
      renderWorkspace();
    });
    $("ws-chapter-filter").addEventListener("change", (e) => {
      if (!session) return;
      session.wsChapter = e.target.value;
      session.currentIndex = 0;
      renderWorkspace();
    });
    $("btn-ws-trap-filter").addEventListener("click", () => {
      if (!session) return;
      session.trapOnly = !session.trapOnly;
      $("btn-ws-trap-filter").classList.toggle("is-active-filter", session.trapOnly);
      session.currentIndex = 0;
      renderWorkspace();
    });
    const toggleFiltersBtn = $("btn-toggle-ws-filters");
    if (toggleFiltersBtn) {
      toggleFiltersBtn.addEventListener("click", () => {
        const tb = document.querySelector(".viewer-toolbar");
        if (!tb) return;
        const open = tb.classList.toggle("filters-open");
        toggleFiltersBtn.setAttribute("aria-expanded", open ? "true" : "false");
        toggleFiltersBtn.classList.toggle("is-active-filter", open);
        if (open) setTimeout(() => $("ws-search-input").focus(), 40);
      });
    }
    $("btn-ws-autonext").addEventListener("click", () => {
      const next = !Boolean(Storage.load().autoNext);
      Storage.setAutoNext(next);
      syncAutoNextBtn();
      clearAutoNext();
      showToast(next ? "Đã bật tự chuyển câu (thi thử & khi làm đúng)." : "Đã tắt tự chuyển câu.");
      haptic(10);
    });
    $("btn-clear-ws-filters").addEventListener("click", clearWsFilters);
    $("ws-font-size").addEventListener("change", (e) => {
      Storage.setFontSize(e.target.value);
      renderWorkspace();
    });

    $("omr-chapter-tabs").querySelectorAll(".omr-tab").forEach((b) => {
      b.addEventListener("click", () => {
        if (!session) return;
        $("omr-chapter-tabs").querySelectorAll(".omr-tab").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        session.omrChapter = b.getAttribute("data-ch");
        renderOmr(getFilteredIds(session));
      });
    });
    $("review-filter-bar").querySelectorAll("[data-rfilter]").forEach((b) => {
      b.addEventListener("click", () => {
        if (!session) return;
        $("review-filter-bar").querySelectorAll("[data-rfilter]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        session.reviewFilter = b.getAttribute("data-rfilter");
        renderOmr(getFilteredIds(session));
      });
    });

    $("btn-mobile-q-prev").addEventListener("click", () => stepQuestion(-1));
    $("btn-mobile-q-next").addEventListener("click", () => stepQuestion(1));
    $("btn-mobile-q-flag").addEventListener("click", () => {
      if (!session) return;
      const ids = getFilteredIds(session);
      if (!ids[session.currentIndex]) return;
      const flagged = Storage.toggleFlag(ids[session.currentIndex]);
      showToast(flagged ? "Đã cắm cờ." : "Đã bỏ cờ.");
      renderWorkspace();
    });
    $("btn-open-omr-drawer").addEventListener("click", openMobileOmr);
    $("btn-close-omr-drawer").addEventListener("click", closeMobileOmr);
    $("mobile-omr-backdrop").addEventListener("click", closeMobileOmr);
    window.addEventListener("resize", syncMobileOmrA11y);

    $("btn-save-note").addEventListener("click", () => {
      if (!noteTargetId) return;
      Storage.setNote(noteTargetId, $("note-textarea").value);
      closeModal("modal-note");
      showToast("Đã lưu ghi chú.");
      if ($("view-exam").classList.contains("active")) renderWorkspace();
      if ($("view-mistakes").classList.contains("active")) renderMistakes();
    });
    $("btn-delete-note").addEventListener("click", () => {
      if (!noteTargetId) return;
      Storage.setNote(noteTargetId, "");
      closeModal("modal-note");
      showToast("Đã xóa ghi chú.");
      if ($("view-exam").classList.contains("active")) renderWorkspace();
      if ($("view-mistakes").classList.contains("active")) renderMistakes();
    });

    $("btn-fc-back").addEventListener("click", () => { renderDashboard(); switchView("view-dashboard"); });
    $("fc-chapter-filter").addEventListener("change", () => buildFlashcardDeck(false));
    $("fc-status-filter").addEventListener("change", () => buildFlashcardDeck(false));
    $("btn-fc-shuffle").addEventListener("click", () => { buildFlashcardDeck(true); showToast("Đã trộn ngẫu nhiên thẻ."); });
    $("btn-fc-reset").addEventListener("click", () => {
      Storage.resetLearnedCards();
      buildFlashcardDeck(false);
      showToast("Đã đặt lại trạng thái thẻ đã thuộc.");
    });
    const doFlip = () => {
      if (!fcDeck.length || Date.now() < suppressFcClickUntil) return;
      fcFlipped = !fcFlipped;
      haptic(10);
      renderFlashcard();
    };
    $("flashcard").addEventListener("click", doFlip);
    $("flashcard").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); doFlip(); }
    });
    $("btn-fc-flip").addEventListener("click", doFlip);
    $("btn-fc-prev").addEventListener("click", () => { if (fcIndex > 0) { fcIndex--; fcFlipped = false; lastFcNavDir = "prev"; renderFlashcard(); } });
    $("btn-fc-next").addEventListener("click", () => { if (fcIndex < fcDeck.length - 1) { fcIndex++; fcFlipped = false; lastFcNavDir = "next"; renderFlashcard(); } });
    $("btn-fc-learned").addEventListener("click", () => {
      if (!fcDeck.length) return;
      const isL = Storage.toggleLearnedCard(fcDeck[fcIndex].id);
      if (isL && Fx) {
        Fx.burstSparkles($("btn-fc-learned"), "green");
        Fx.floatPopup($("btn-fc-learned"), "✓ Đã thuộc!", "green");
      }
      showToast(isL ? "Đã đánh dấu đã thuộc!" : "Đã bỏ đánh dấu đã thuộc.");
      renderFlashcard();
    });

    $("btn-theory-back").addEventListener("click", () => { renderDashboard(); switchView("view-dashboard"); });
    $("theory-search-input").addEventListener("input", renderTheory);

    $("btn-traps-back").addEventListener("click", () => { renderDashboard(); switchView("view-dashboard"); });
    $("tab-traps-ai").addEventListener("click", () => { activeTrapTab = "traps"; renderTraps(); });
    $("tab-traps-quirks").addEventListener("click", () => { activeTrapTab = "calc"; renderTraps(); });
    $("btn-practice-traps").addEventListener("click", () => {
      const ids = activeTrapTab === "traps"
        ? ALL_QUESTIONS.filter((q) => Boolean(q.trapNote)).map((q) => q.id)
        : ALL_QUESTIONS.filter((q) => q.category === "calc").map((q) => q.id);
      startSession({
        mode: "practice",
        title: activeTrapTab === "traps" ? "Săn câu bẫy dễ nhầm" : "Luyện bài tập tính toán & tình huống",
        deckKey: activeTrapTab,
        questionIds: ids,
        shuffleQ: true
      });
    });

    $("btn-mistakes-back").addEventListener("click", () => { renderDashboard(); switchView("view-dashboard"); });
    $("mistake-filter-chapter").addEventListener("change", renderMistakes);
    document.querySelectorAll("[data-mtab]").forEach((b) => {
      b.addEventListener("click", () => {
        activeMistakeTab = b.getAttribute("data-mtab");
        renderMistakes();
      });
    });
    $("btn-practice-mistakes").addEventListener("click", () => {
      const st = Storage.load();
      const ch = $("mistake-filter-chapter").value;
      const ids = Object.keys(st.mistakes).filter((id) => Q_MAP[id] && (ch === "all" || Q_MAP[id].chapter === ch));
      if (!ids.length) return;
      startSession({
        mode: "practice",
        title: "Ôn lại các câu làm sai",
        deckKey: "mistakes",
        questionIds: ids,
        shuffleQ: true
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["modal-real-exam", "modal-doc", "modal-stats", "modal-confirm", "modal-note", "modal-builder", "modal-result"].forEach((id) => {
          if (!$(id).classList.contains("hidden")) {
            if (id === "modal-confirm") pendingConfirmAction = null;
            if (id === "modal-doc") $("doc-pdf-wrap").innerHTML = "";
            closeModal(id);
          }
        });
        closeMobileOmr();
        return;
      }
      if (e.target && e.target.closest("input, textarea, select")) return;
      if (e.code === "Space" && e.target && e.target.closest("button, a")) return;
      if (!$("modal-real-exam").classList.contains("hidden") || !$("modal-note").classList.contains("hidden") || !$("modal-builder").classList.contains("hidden") || !$("modal-confirm").classList.contains("hidden") || !$("modal-stats").classList.contains("hidden") || !$("modal-doc").classList.contains("hidden")) return;

      if ($("view-flashcard").classList.contains("active")) {
        if (e.code === "Space") { e.preventDefault(); doFlip(); }
        else if (e.key === "ArrowLeft" && fcIndex > 0) { fcIndex--; fcFlipped = false; lastFcNavDir = "prev"; renderFlashcard(); }
        else if (e.key === "ArrowRight" && fcIndex < fcDeck.length - 1) { fcIndex++; fcFlipped = false; lastFcNavDir = "next"; renderFlashcard(); }
        else if (e.key.toLowerCase() === "l" && fcDeck.length) {
          const isL = Storage.toggleLearnedCard(fcDeck[fcIndex].id);
          if (isL && Fx) {
            Fx.burstSparkles($("btn-fc-learned"), "green");
            Fx.floatPopup($("btn-fc-learned"), "✓ Đã thuộc!", "green");
          }
          renderFlashcard();
        }
        return;
      }

      if ($("view-exam").classList.contains("active") && session) {
        const ids = getFilteredIds(session);
        const qId = ids[session.currentIndex];
        const q = qId ? Q_MAP[qId] : null;
        if (e.key === "ArrowLeft") { e.preventDefault(); stepQuestion(-1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); stepQuestion(1); }
        else if (e.code === "Space" && session.mode !== "exam") {
          e.preventDefault();
          session.drawerOpen = !session.drawerOpen;
          renderWorkspace();
        } else if (e.key.toLowerCase() === "f" && qId) {
          const flagged = Storage.toggleFlag(qId);
          showToast(flagged ? "Đã cắm cờ." : "Đã bỏ cờ.");
          renderWorkspace();
        } else if (e.key.toLowerCase() === "n" && qId) {
          e.preventDefault();
          openNoteModal(qId);
        } else if (q && (session.mode === "exam" || session.mode === "practice")) {
          const upper = e.key.toUpperCase();
          const numMap = { "1": "A", "2": "B", "3": "C", "4": "D", "5": "E" };
          const pickDisp = numMap[upper] || (["A", "B", "C", "D", "E"].includes(upper) ? upper : null);
          if (pickDisp) {
            const found = getOrderedOptions(q, session).find((o) => o.displayKey === pickDisp);
            if (found) selectAnswer(qId, found.origKey);
          }
        }
      }
    });
  }

  // ==================== TOUCH SWIPE GESTURES ====================
  function initTouchGestures() {
    const anyModalOpen = () =>
      ["modal-real-exam", "modal-doc", "modal-stats", "modal-confirm", "modal-note", "modal-builder", "modal-result"]
        .some((id) => !$(id).classList.contains("hidden"));

    // 1. Swipe left/right on Question card to switch questions
    const qScroll = $("question-scroll");
    const hintPill = $("swipe-hint-pill");
    if (qScroll) {
      let sx = 0, sy = 0, st = 0, tracking = false, locked = false;
      const getCard = () => qScroll.querySelector(".question-card");
      const resetSwipe = () => {
        const card = getCard();
        if (card) {
          card.style.transition = "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)";
          card.style.transform = "";
          setTimeout(() => { if (card.style) card.style.transition = ""; }, 220);
        }
        if (hintPill) hintPill.classList.add("hidden");
        tracking = false;
        locked = false;
      };

      qScroll.addEventListener("touchstart", (e) => {
        if (!session || anyModalOpen() || e.touches.length !== 1) return;
        if (e.target && e.target.closest("input, textarea, select")) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        st = Date.now();
        tracking = true;
        locked = false;
      }, { passive: true });

      qScroll.addEventListener("touchmove", (e) => {
        if (!tracking || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - sx;
        const dy = e.touches[0].clientY - sy;
        if (!locked) {
          if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
            tracking = false;
            return;
          }
          if (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            locked = true;
          } else {
            return;
          }
        }
        const ids = getFilteredIds(session);
        const canPrev = session.currentIndex > 0;
        const canNext = session.currentIndex < ids.length - 1;
        const allowed = (dx > 0 && canPrev) || (dx < 0 && canNext);
        const clamped = Math.max(-68, Math.min(68, allowed ? dx * 0.65 : dx * 0.2));
        const card = getCard();
        if (card) {
          card.style.transition = "none";
          card.style.transform = `translateX(${clamped.toFixed(1)}px)`;
        }
        if (hintPill) {
          if (dx < -28 && canNext) {
            hintPill.textContent = "Câu tiếp ›";
            hintPill.classList.remove("hidden");
          } else if (dx > 28 && canPrev) {
            hintPill.textContent = "‹ Câu trước";
            hintPill.classList.remove("hidden");
          } else {
            hintPill.classList.add("hidden");
          }
        }
      }, { passive: true });

      qScroll.addEventListener("touchend", (e) => {
        if (!tracking || !e.changedTouches || !e.changedTouches.length) {
          if (locked) resetSwipe();
          return;
        }
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        const dt = Date.now() - st;
        const wasLocked = locked;
        resetSwipe();
        if (!wasLocked && !(Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5)) return;
        const fast = Math.abs(dx) >= 34 && dt < 240;
        if (Math.abs(dx) >= 54 || fast) {
          if (dx < 0) {
            haptic(10);
            stepQuestion(1);
          } else {
            haptic(10);
            stepQuestion(-1);
          }
        }
      }, { passive: true });
      qScroll.addEventListener("touchcancel", resetSwipe, { passive: true });
    }

    // 2. Swipe left/right to navigate 3D Flashcards; swipe up to mark learned
    const fcEl = $("flashcard");
    if (fcEl) {
      let fx0 = 0, fy0 = 0, fActive = false;
      fcEl.addEventListener("touchstart", (e) => {
        if (!fcDeck.length || e.touches.length !== 1) return;
        fx0 = e.touches[0].clientX;
        fy0 = e.touches[0].clientY;
        fActive = true;
      }, { passive: true });
      fcEl.addEventListener("touchend", (e) => {
        if (!fActive || !e.changedTouches || !e.changedTouches.length) return;
        fActive = false;
        const dx = e.changedTouches[0].clientX - fx0;
        const dy = e.changedTouches[0].clientY - fy0;
        if (Math.abs(dx) >= 52 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          suppressFcClickUntil = Date.now() + 320;
          if (dx < 0 && fcIndex < fcDeck.length - 1) {
            fcIndex++;
            fcFlipped = false;
            lastFcNavDir = "next";
            haptic(10);
            renderFlashcard();
          } else if (dx > 0 && fcIndex > 0) {
            fcIndex--;
            fcFlipped = false;
            lastFcNavDir = "prev";
            haptic(10);
            renderFlashcard();
          }
        } else if (dy <= -65 && Math.abs(dy) > Math.abs(dx) * 1.4 && fcDeck.length) {
          suppressFcClickUntil = Date.now() + 320;
          const isL = Storage.toggleLearnedCard(fcDeck[fcIndex].id);
          if (isL && Fx) {
            Fx.burstSparkles($("btn-fc-learned"), "green");
            Fx.floatPopup($("btn-fc-learned"), "✓ Đã thuộc!", "green");
          }
          haptic([15, 28, 18]);
          showToast(isL ? "Đã đánh dấu đã thuộc!" : "Đã bỏ đánh dấu đã thuộc.");
          renderFlashcard();
        }
      }, { passive: true });
    }

    // 3. Swipe down on OMR bottom sheet to close
    const paneRight = $("pane-right");
    const omrList = $("omr-list");
    if (paneRight) {
      let oy0 = 0, ox0 = 0, oActive = false;
      paneRight.addEventListener("touchstart", (e) => {
        if (window.innerWidth > 960 || !paneRight.classList.contains("open") || e.touches.length !== 1) return;
        const onHead = e.target && e.target.closest(".omr-drawer-head, .omr-legend");
        const atTop = omrList && omrList.scrollTop <= 0;
        if (!onHead && !atTop) return;
        ox0 = e.touches[0].clientX;
        oy0 = e.touches[0].clientY;
        oActive = true;
      }, { passive: true });
      paneRight.addEventListener("touchend", (e) => {
        if (!oActive || !e.changedTouches || !e.changedTouches.length) return;
        oActive = false;
        const dx = e.changedTouches[0].clientX - ox0;
        const dy = e.changedTouches[0].clientY - oy0;
        if (dy >= 65 && Math.abs(dy) > Math.abs(dx) * 1.3) {
          haptic(10);
          closeMobileOmr();
        }
      }, { passive: true });
    }

    // 4. Swipe left/right on slide text viewer to flip pages
    const docText = $("doc-text-wrap");
    if (docText) {
      let dx0 = 0, dy0 = 0, dActive = false;
      docText.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        dx0 = e.touches[0].clientX;
        dy0 = e.touches[0].clientY;
        dActive = true;
      }, { passive: true });
      docText.addEventListener("touchend", (e) => {
        if (!dActive || !e.changedTouches || !e.changedTouches.length) return;
        dActive = false;
        const dx = e.changedTouches[0].clientX - dx0;
        const dy = e.changedTouches[0].clientY - dy0;
        if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          const info = SLIDES[docState.chapter];
          if (dx < 0 && info && docState.page < info.total) {
            docState.page += 1;
            haptic(10);
            renderDocViewer();
          } else if (dx > 0 && docState.page > 1) {
            docState.page -= 1;
            haptic(10);
            renderDocViewer();
          }
        }
      }, { passive: true });
    }
  }

  // ==================== INIT ====================
  bindEvents();
  initTouchGestures();
  if (Fx) {
    Fx.initGlobalRipple();
    Fx.initHeroCanvas("hero-fx-canvas");
  }
  syncMobileOmrA11y();
  syncAutoNextBtn();
  renderDashboard();
})();
