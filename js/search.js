// Tìm kiếm tiếng Việt có/không dấu & từ khóa kỹ thuật mạng máy tính
window.MmtSearch = (function () {
  function stripAccents(text) {
    return String(text || "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function normalize(text, removeAccents) {
    let s = String(text || "").toLowerCase().trim();
    if (removeAccents) s = stripAccents(s);
    s = s.replace(/[^\p{L}\p{N}\s/]/gu, " ");
    return s.replace(/\s+/g, " ").trim();
  }

  function tokenize(text) {
    return new Set(
      normalize(text, true)
        .split(" ")
        .filter((t) => t.length > 1)
    );
  }

  function scoreQuestion(query, q) {
    const qNorm = normalize(query, false);
    const qAscii = normalize(query, true);
    if (!qAscii) return 1;

    const idAscii = normalize(q.id, true);
    const slideAscii = normalize(q.slideRef || "", true);
    const stemNorm = normalize(q.question, false);
    const stemAscii = normalize(q.question, true);
    const optsText = (q.options || []).map((o) => o.text).join(" ");
    const combined = `${q.id} ${q.slideRef || ""} ${q.topic || ""} ${q.categoryLabel || ""} ${q.question} ${optsText} ${q.explanation || ""}`;
    const combAscii = normalize(combined, true);

    if (idAscii === qAscii || idAscii.includes(qAscii)) return 1.5;

    let score = 0;
    if (stemNorm.includes(qNorm)) score += 0.65;
    else if (stemAscii.includes(qAscii)) score += 0.55;
    else if (slideAscii.includes(qAscii)) score += 0.45;
    else if (combAscii.includes(qAscii)) score += 0.35;

    const qToks = tokenize(query);
    if (qToks.size > 0) {
      const stemToks = tokenize(q.question);
      const combToks = tokenize(combined);
      let stemHit = 0;
      let combHit = 0;
      qToks.forEach((tok) => {
        if (stemToks.has(tok)) stemHit += 1;
        if (combToks.has(tok)) combHit += 1;
      });
      score += 0.35 * (stemHit / qToks.size) + 0.2 * (combHit / qToks.size);
    }

    return score;
  }

  function filterQuestions(questions, query) {
    const clean = String(query || "").trim();
    if (!clean) return questions.slice();
    return questions
      .map((q) => ({ q, s: scoreQuestion(clean, q) }))
      .filter((x) => x.s >= 0.22)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.q);
  }

  return { stripAccents, normalize, scoreQuestion, filterQuestions };
})();
