// Lưu trữ tiến độ học tập trên trình duyệt (localStorage) + Xuất/Nhập JSON
window.MmtStorage = (function () {
  const KEY = "mmt_studio_v1";

  function defaultState() {
    return {
      draft: null,
      history: [],
      mistakes: {},          // { [qId]: { wrongCount, lastWrongAt } }
      flags: [],             // [qId, ...]
      notes: {},             // { [qId]: "note text" }
      learnedCards: [],      // [fcId, ...]
      masteredQuestions: [], // [qId, ...]
      fontSize: "md",        // "sm" | "md" | "lg"
      autoNext: false
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed && typeof parsed === "object" ? parsed : {});
    } catch (_) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (_) {
      return false;
    }
  }

  function update(fn) {
    const state = load();
    fn(state);
    save(state);
    return state;
  }

  function saveDraft(draft) {
    return update((s) => { s.draft = draft; });
  }

  function clearDraft() {
    return update((s) => { s.draft = null; });
  }

  function addHistory(entry) {
    return update((s) => {
      s.history.unshift(entry);
      if (s.history.length > 50) s.history = s.history.slice(0, 50);
    });
  }

  function recordMistake(qId) {
    return update((s) => {
      const prev = s.mistakes[qId] || { wrongCount: 0 };
      s.mistakes[qId] = {
        wrongCount: prev.wrongCount + 1,
        lastWrongAt: new Date().toISOString()
      };
    });
  }

  function removeMistake(qId) {
    return update((s) => {
      delete s.mistakes[qId];
    });
  }

  function markMastered(qId) {
    return update((s) => {
      if (!s.masteredQuestions.includes(qId)) s.masteredQuestions.push(qId);
    });
  }

  function toggleFlag(qId) {
    let isFlagged = false;
    update((s) => {
      const idx = s.flags.indexOf(qId);
      if (idx >= 0) {
        s.flags.splice(idx, 1);
        isFlagged = false;
      } else {
        s.flags.push(qId);
        isFlagged = true;
      }
    });
    return isFlagged;
  }

  function setNote(qId, text) {
    const clean = (text || "").trim();
    return update((s) => {
      if (clean) s.notes[qId] = clean;
      else delete s.notes[qId];
    });
  }

  function toggleLearnedCard(fcId) {
    let learned = false;
    update((s) => {
      const idx = s.learnedCards.indexOf(fcId);
      if (idx >= 0) {
        s.learnedCards.splice(idx, 1);
        learned = false;
      } else {
        s.learnedCards.push(fcId);
        learned = true;
      }
    });
    return learned;
  }

  function resetLearnedCards() {
    return update((s) => { s.learnedCards = []; });
  }

  function setFontSize(sz) {
    return update((s) => { s.fontSize = sz; });
  }

  function setAutoNext(enabled) {
    return update((s) => { s.autoNext = Boolean(enabled); });
  }

  function exportJson() {
    const state = load();
    const payload = {
      app: "MMT_STUDIO",
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const day = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `mmt-backup-${day}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importJson(jsonText) {
    try {
      const parsed = JSON.parse(jsonText);
      const src = parsed && parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
      if (!src || typeof src !== "object") {
        return { ok: false, message: "Tệp JSON không hợp lệ." };
      }
      const next = defaultState();
      if (Array.isArray(src.history)) next.history = src.history;
      if (src.mistakes && typeof src.mistakes === "object") next.mistakes = src.mistakes;
      if (Array.isArray(src.flags)) next.flags = src.flags;
      if (src.notes && typeof src.notes === "object") next.notes = src.notes;
      if (Array.isArray(src.learnedCards)) next.learnedCards = src.learnedCards;
      if (Array.isArray(src.masteredQuestions)) next.masteredQuestions = src.masteredQuestions;
      if (src.draft && typeof src.draft === "object") next.draft = src.draft;
      if (["sm", "md", "lg"].includes(src.fontSize)) next.fontSize = src.fontSize;
      if (typeof src.autoNext === "boolean") next.autoNext = src.autoNext;
      save(next);
      return { ok: true, message: "Đã khôi phục dữ liệu học tập thành công!" };
    } catch (_) {
      return { ok: false, message: "Không đọc được tệp JSON. Vui lòng chọn đúng tệp sao lưu." };
    }
  }

  function clearAll() {
    save(defaultState());
    return defaultState();
  }

  return {
    load,
    save,
    saveDraft,
    clearDraft,
    addHistory,
    recordMistake,
    removeMistake,
    markMastered,
    toggleFlag,
    setNote,
    toggleLearnedCard,
    resetLearnedCards,
    setFontSize,
    setAutoNext,
    exportJson,
    importJson,
    clearAll
  };
})();
