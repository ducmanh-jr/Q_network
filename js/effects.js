// Mạng máy tính Studio — Light-Mode 3D & Special Interactive Effects Engine
// Zero external dependencies, hardware-accelerated CSS/Canvas, auto-pauses when idle.
window.MmtEffects = (function () {
  "use strict";

  const reducedMotionMQ = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  let fxEnabled = true;

  // Confetti & sparkle particle state
  let fxCanvas = null;
  let fxCtx = null;
  let particles = [];
  let fxRafId = null;

  // Hero network constellation canvas state
  let heroCanvas = null;
  let heroCtx = null;
  let heroNodes = [];
  let heroRafId = null;
  let heroMouse = { x: 0.5, y: 0.5, active: false };
  let heroWidth = 0;
  let heroHeight = 0;

  let rippleBound = false;

  const CONFETTI_COLORS = [
    "#1d4ed8",
    "#0284c7",
    "#16a34a",
    "#d97706",
    "#7c3aed",
    "#e11d48",
    "#0ea5e9"
  ];

  const SPARKLE_PALETTES = {
    green: ["#16a34a", "#22c55e", "#4ade80", "#1d4ed8", "#facc15"],
    blue: ["#1d4ed8", "#3b82f6", "#60a5fa", "#0284c7", "#a5f3fc"],
    amber: ["#d97706", "#f59e0b", "#fbbf24", "#1d4ed8", "#16a34a"]
  };

  function isEnabled() {
    if (reducedMotionMQ.matches) return false;
    return fxEnabled;
  }

  function applyBodyClass() {
    document.body.classList.toggle("reduce-fx", !isEnabled());
    if (!isEnabled()) {
      clearFxCanvas();
      stopHeroLoop();
      document.querySelectorAll(".fx-tilt").forEach((el) => {
        el.style.transform = "";
        el.style.removeProperty("--glare-x");
        el.style.removeProperty("--glare-y");
      });
    } else {
      startHeroLoop();
    }
  }

  function ensureFxCanvas() {
    if (!fxCanvas) {
      fxCanvas = document.getElementById("fx-canvas");
      if (!fxCanvas) {
        fxCanvas = document.createElement("canvas");
        fxCanvas.id = "fx-canvas";
        fxCanvas.className = "fx-canvas";
        fxCanvas.setAttribute("aria-hidden", "true");
        document.body.appendChild(fxCanvas);
      }
      fxCtx = fxCanvas.getContext("2d");
      resizeFxCanvas();
      window.addEventListener("resize", resizeFxCanvas);
    }
    return fxCanvas;
  }

  function resizeFxCanvas() {
    if (!fxCanvas || !fxCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    fxCanvas.width = Math.round(w * dpr);
    fxCanvas.height = Math.round(h * dpr);
    fxCanvas.style.width = w + "px";
    fxCanvas.style.height = h + "px";
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function clearFxCanvas() {
    particles = [];
    if (fxRafId) {
      cancelAnimationFrame(fxRafId);
      fxRafId = null;
    }
    if (fxCtx && fxCanvas) {
      fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function startFxLoop() {
    if (fxRafId) return;
    let lastTime = performance.now();

    function tick(now) {
      const dt = Math.min((now - lastTime) / 16.6667, 2.5);
      lastTime = now;
      const w = window.innerWidth;
      const h = window.innerHeight;
      fxCtx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife || p.y > h + 60) {
          particles.splice(i, 1);
          continue;
        }

        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const lifeRatio = p.life / p.maxLife;
        const alpha = p.kind === "confetti"
          ? (lifeRatio > 0.72 ? (1 - lifeRatio) / 0.28 : 1)
          : Math.max(0, 1 - lifeRatio);

        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, Math.min(1, alpha));
        fxCtx.translate(p.x, p.y);
        fxCtx.fillStyle = p.color;

        if (p.kind === "confetti") {
          p.tiltAngle += p.tiltSpeed * dt;
          p.rot += p.rotSpeed * dt;
          const flipScale = Math.cos(p.tiltAngle);
          fxCtx.rotate(p.rot);
          fxCtx.scale(1, Math.abs(flipScale) * 0.85 + 0.15);
          if (p.shape === "rect") {
            fxCtx.fillRect(-p.size / 2, -p.height / 2, p.size, p.height);
          } else {
            fxCtx.beginPath();
            fxCtx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
            fxCtx.fill();
          }
        } else if (p.kind === "star") {
          p.rot += p.rotSpeed * dt;
          fxCtx.rotate(p.rot);
          const s = p.size * (1 - lifeRatio * 0.4);
          fxCtx.beginPath();
          for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) / 2;
            const x1 = Math.cos(ang) * s;
            const y1 = Math.sin(ang) * s;
            const x2 = Math.cos(ang + Math.PI / 4) * (s * 0.35);
            const y2 = Math.sin(ang + Math.PI / 4) * (s * 0.35);
            if (k === 0) fxCtx.moveTo(x1, y1);
            else fxCtx.lineTo(x1, y1);
            fxCtx.lineTo(x2, y2);
          }
          fxCtx.closePath();
          fxCtx.fill();
        } else {
          const r = p.size * (1 - lifeRatio * 0.5);
          fxCtx.beginPath();
          fxCtx.arc(0, 0, Math.max(0.8, r), 0, Math.PI * 2);
          fxCtx.fill();
        }
        fxCtx.restore();
      }

      if (particles.length > 0 && isEnabled()) {
        fxRafId = requestAnimationFrame(tick);
      } else {
        fxRafId = null;
        if (fxCtx) fxCtx.clearRect(0, 0, w, h);
      }
    }

    fxRafId = requestAnimationFrame(tick);
  }

  function spawnConfettiFrom(originX, originY, angleDeg, spreadDeg, count, speedMin, speedMax) {
    for (let i = 0; i < count; i++) {
      const ang = ((angleDeg + (Math.random() - 0.5) * spreadDeg) * Math.PI) / 180;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      const isRect = Math.random() < 0.72;
      particles.push({
        kind: "confetti",
        shape: isRect ? "rect" : "dot",
        x: originX + (Math.random() - 0.5) * 18,
        y: originY + (Math.random() - 0.5) * 12,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 7 + Math.random() * 5.5,
        height: 4 + Math.random() * 4.5,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        gravity: 0.24 + Math.random() * 0.08,
        drag: 0.982,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        tiltAngle: Math.random() * Math.PI * 2,
        tiltSpeed: 0.08 + Math.random() * 0.14,
        life: 0,
        maxLife: 95 + Math.random() * 55
      });
    }
  }

  function burstConfetti(opts) {
    if (!isEnabled()) return;
    ensureFxCanvas();
    const intensity = (opts && opts.intensity) || "high";
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (intensity === "mini") {
      spawnConfettiFrom(w * 0.5, Math.min(180, h * 0.25), -90, 120, 26, 4.5, 9.5);
    } else if (intensity === "medium") {
      spawnConfettiFrom(w * 0.18, h * 0.72, -62, 46, 30, 8, 15);
      spawnConfettiFrom(w * 0.82, h * 0.72, -118, 46, 30, 8, 15);
    } else {
      spawnConfettiFrom(w * 0.12, h * 0.78, -58, 48, 44, 9.5, 17.5);
      spawnConfettiFrom(w * 0.88, h * 0.78, -122, 48, 44, 9.5, 17.5);
      spawnConfettiFrom(w * 0.5, h * 0.12, 90, 130, 26, 2, 6.5);
    }
    startFxLoop();
  }

  function burstSparkles(targetEl, paletteName) {
    if (!isEnabled() || !targetEl || !targetEl.getBoundingClientRect) return;
    const rect = targetEl.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    ensureFxCanvas();
    const cx = rect.left + Math.min(rect.width * 0.5, 220);
    const cy = rect.top + rect.height * 0.5;
    const palette = SPARKLE_PALETTES[paletteName] || SPARKLE_PALETTES.green;
    const count = 18;

    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 2.4 + Math.random() * 4.8;
      particles.push({
        kind: i % 2 === 0 ? "star" : "dot",
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        size: i % 2 === 0 ? 5.5 + Math.random() * 4.5 : 2.5 + Math.random() * 2.5,
        color: palette[Math.floor(Math.random() * palette.length)],
        gravity: 0.12,
        drag: 0.94,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.16,
        life: 0,
        maxLife: 34 + Math.random() * 22
      });
    }
    startFxLoop();
  }

  function floatPopup(targetEl, text, tone) {
    if (!isEnabled() || !targetEl || !targetEl.getBoundingClientRect) return;
    const rect = targetEl.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    const pop = document.createElement("div");
    pop.className = `fx-float-popup tone-${tone || "green"}`;
    pop.textContent = text;
    const left = Math.max(40, Math.min(window.innerWidth - 80, rect.left + rect.width * 0.5));
    const top = Math.max(44, rect.top + 4);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    document.body.appendChild(pop);
    pop.addEventListener("animationend", () => pop.remove());
    setTimeout(() => { if (pop.parentNode) pop.remove(); }, 1100);
  }

  function attachTilt(target, opts) {
    const maxAngle = (opts && opts.maxAngle) || 7;
    const liftZ = (opts && opts.liftZ) || 6;
    const nodes = typeof target === "string"
      ? Array.from(document.querySelectorAll(target))
      : target
        ? (Array.isArray(target) || target instanceof NodeList ? Array.from(target) : [target])
        : [];

    nodes.forEach((el) => {
      if (!el || el.dataset.tiltBound === "1") return;
      el.dataset.tiltBound = "1";
      el.classList.add("fx-tilt");

      el.addEventListener("pointermove", (e) => {
        if (!isEnabled() || e.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - ny) * 2 * maxAngle;
        const ry = (nx - 0.5) * 2 * maxAngle;
        el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(${liftZ}px)`;
        el.style.setProperty("--glare-x", `${(nx * 100).toFixed(1)}%`);
        el.style.setProperty("--glare-y", `${(ny * 100).toFixed(1)}%`);
      });

      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  function initGlobalRipple() {
    if (rippleBound) return;
    rippleBound = true;
    document.addEventListener("pointerdown", (e) => {
      if (!isEnabled() || e.button !== 0) return;
      const el = e.target.closest(".btn, .option-row, .omr-q-chip, .grammar-opt-btn, .filter-chip");
      if (!el || el.disabled) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const size = Math.max(rect.width, rect.height) * 1.4;
      const ripple = document.createElement("span");
      ripple.className = "fx-ripple";
      if (el.classList.contains("btn-primary") || el.classList.contains("selected") || el.classList.contains("active")) {
        ripple.classList.add("fx-ripple-light");
      }
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      el.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
      setTimeout(() => { if (ripple.parentNode) ripple.remove(); }, 650);
    });
  }

  function animateNumber(el, targetValue, opts) {
    if (!el) return;
    const decimals = (opts && opts.decimals) || 0;
    const suffix = (opts && opts.suffix) || "";
    const duration = (opts && opts.duration) || 680;
    const end = Number(targetValue) || 0;

    if (!isEnabled()) {
      el.textContent = end.toFixed(decimals) + suffix;
      return;
    }

    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = end * eased;
      el.textContent = val.toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = end.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(step);
  }

  function resizeHeroCanvas() {
    if (!heroCanvas || !heroCtx) return;
    const parent = heroCanvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroWidth = parent.clientWidth;
    heroHeight = parent.clientHeight;
    heroCanvas.width = Math.round(heroWidth * dpr);
    heroCanvas.height = Math.round(heroHeight * dpr);
    heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedHeroNodes() {
    heroNodes = [];
    const palette = ["rgba(29, 78, 216, ", "rgba(59, 130, 246, ", "rgba(100, 116, 139, "];
    const count = 26;
    for (let i = 0; i < count; i++) {
      heroNodes.push({
        x: Math.random() * (heroWidth || 1180),
        y: Math.random() * (heroHeight || 110),
        z: 0.35 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.16,
        r: 1.8 + Math.random() * 2.2,
        colorPrefix: palette[i % palette.length]
      });
    }
  }

  function stopHeroLoop() {
    if (heroRafId) {
      cancelAnimationFrame(heroRafId);
      heroRafId = null;
    }
    if (heroCtx && heroWidth && heroHeight) {
      heroCtx.clearRect(0, 0, heroWidth, heroHeight);
    }
  }

  function startHeroLoop() {
    if (!heroCanvas || !heroCtx || heroRafId || !isEnabled()) return;
    resizeHeroCanvas();
    if (!heroNodes.length) seedHeroNodes();

    function draw() {
      const dashView = document.getElementById("view-dashboard");
      if (!isEnabled() || !dashView || !dashView.classList.contains("active")) {
        heroRafId = null;
        return;
      }
      if (!heroWidth || !heroHeight) resizeHeroCanvas();

      heroCtx.clearRect(0, 0, heroWidth, heroHeight);
      const px = heroMouse.active ? (heroMouse.x - 0.5) * 18 : 0;
      const py = heroMouse.active ? (heroMouse.y - 0.5) * 10 : 0;

      for (let i = 0; i < heroNodes.length; i++) {
        const n = heroNodes[i];
        n.x += n.vx * n.z;
        n.y += n.vy * n.z;
        if (n.x < -20) n.x = heroWidth + 20;
        if (n.x > heroWidth + 20) n.x = -20;
        if (n.y < -16) n.y = heroHeight + 16;
        if (n.y > heroHeight + 16) n.y = -16;
      }

      for (let i = 0; i < heroNodes.length; i++) {
        const a = heroNodes[i];
        const ax = a.x + px * a.z;
        const ay = a.y + py * a.z;
        for (let j = i + 1; j < heroNodes.length; j++) {
          const b = heroNodes[j];
          const bx = b.x + px * b.z;
          const by = b.y + py * b.z;
          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.17 * Math.min(a.z, b.z);
            heroCtx.strokeStyle = `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
            heroCtx.lineWidth = 1;
            heroCtx.beginPath();
            heroCtx.moveTo(ax, ay);
            heroCtx.lineTo(bx, by);
            heroCtx.stroke();
          }
        }
      }

      for (let i = 0; i < heroNodes.length; i++) {
        const n = heroNodes[i];
        const nx = n.x + px * n.z;
        const ny = n.y + py * n.z;
        const alpha = 0.18 + n.z * 0.24;
        heroCtx.fillStyle = `${n.colorPrefix}${alpha.toFixed(3)})`;
        heroCtx.beginPath();
        heroCtx.arc(nx, ny, n.r * n.z, 0, Math.PI * 2);
        heroCtx.fill();
      }

      heroRafId = requestAnimationFrame(draw);
    }

    heroRafId = requestAnimationFrame(draw);
  }

  function initHeroCanvas(canvasId) {
    heroCanvas = document.getElementById(canvasId);
    if (!heroCanvas) return;
    heroCtx = heroCanvas.getContext("2d");
    resizeHeroCanvas();
    seedHeroNodes();

    const header = heroCanvas.parentElement;
    if (header) {
      header.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = header.getBoundingClientRect();
        heroMouse.x = (e.clientX - rect.left) / Math.max(1, rect.width);
        heroMouse.y = (e.clientY - rect.top) / Math.max(1, rect.height);
        heroMouse.active = true;
      });
      header.addEventListener("pointerleave", () => {
        heroMouse.active = false;
      });
    }
    window.addEventListener("resize", () => {
      if (heroCanvas) resizeHeroCanvas();
    });
    startHeroLoop();
  }

  if (reducedMotionMQ.addEventListener) {
    reducedMotionMQ.addEventListener("change", applyBodyClass);
  }

  applyBodyClass();

  return {
    isEnabled,
    burstConfetti,
    burstSparkles,
    floatPopup,
    attachTilt,
    initGlobalRipple,
    animateNumber,
    initHeroCanvas,
    startHeroLoop,
    stopHeroLoop
  };
})();
