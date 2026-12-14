(function () {
  "use strict";

  const fineQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  class Spring {
    constructor(initial, { stiffness = 300, damping = 30, mass = 1 } = {}) {
      this.value = initial;
      this.target = initial;
      this.velocity = 0;
      this.stiffness = stiffness;
      this.damping = damping;
      this.mass = mass;
    }
    set(t) {
      this.target = t;
    }
    jump(v) {
      this.value = v;
      this.target = v;
      this.velocity = 0;
    }
    step(dt) {
      const clampedDt = Math.min(dt, 0.05);
      const maxH = 0.002;
      const substeps = Math.max(1, Math.ceil(clampedDt / maxH));
      const h = clampedDt / substeps;
      for (let i = 0; i < substeps; i++) {
        const force = -this.stiffness * (this.value - this.target) - this.damping * this.velocity;
        const accel = force / this.mass;
        this.velocity += accel * h;
        this.value += this.velocity * h;
      }
      if (!Number.isFinite(this.value)) this.jump(this.target);
      return this.value;
    }
  }

  let active = false;
  let rootEl = null;
  let rafId = 0;
  let cleanupListeners = null;

  function teardown() {
    if (!active) return;
    active = false;
    document.documentElement.classList.remove("has-cursor");
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    if (cleanupListeners) cleanupListeners();
    cleanupListeners = null;
    if (rootEl) rootEl.remove();
    rootEl = null;
  }

  function mount() {
    if (active) return;
    active = true;
    document.documentElement.classList.add("has-cursor");

    rootEl = document.createElement("div");
    rootEl.setAttribute("aria-hidden", "true");
    rootEl.style.cssText = "position:fixed;inset:0;z-index:90;pointer-events:none;";

    const ringEl = document.createElement("div");
    ringEl.style.cssText = [
      "position:absolute",
      "left:0",
      "top:0",
      "width:30px",
      "height:30px",
      "border-radius:9999px",
      "border:1px solid rgba(236, 200, 119, 0.8)",
      "mix-blend-mode:difference",
      "will-change:transform,width,height",
      "box-sizing:border-box",
      "transform:translate3d(-100px,-100px,0) translate(-50%,-50%)"
    ].join(";");

    const lookEl = document.createElement("span");
    lookEl.textContent = "Look";
    lookEl.style.cssText = [
      "position:absolute",
      "inset:0",
      "display:grid",
      "place-items:center",
      "font-size:0.62rem",
      "font-weight:700",
      "text-transform:uppercase",
      "letter-spacing:0.22em",
      "color:var(--color-gold-hi, #ecc877)",
      "font-stretch:120%",
      "opacity:0",
      "transition:opacity 0.2s ease",
      "user-select:none"
    ].join(";");
    ringEl.appendChild(lookEl);

    const dotEl = document.createElement("div");
    dotEl.style.cssText = [
      "position:absolute",
      "left:0",
      "top:0",
      "width:6px",
      "height:6px",
      "border-radius:9999px",
      "background:var(--color-gold-hi, #ecc877)",
      "will-change:transform",
      "transform:translate3d(-100px,-100px,0) translate(-50%,-50%)"
    ].join(";");

    rootEl.appendChild(ringEl);
    rootEl.appendChild(dotEl);
    document.body.appendChild(rootEl);

    // Exact Framer Motion springs from original Cursor (0yuecdmwyzd26.js)
    const dotX = new Spring(-100, { stiffness: 900, damping: 60, mass: 0.4 });
    const dotY = new Spring(-100, { stiffness: 900, damping: 60, mass: 0.4 });
    const ringX = new Spring(-100, { stiffness: 260, damping: 30, mass: 0.6 });
    const ringY = new Spring(-100, { stiffness: 260, damping: 30, mass: 0.6 });
    const ringSize = new Spring(30, { stiffness: 380, damping: 28, mass: 1 });
    const ringScale = new Spring(1, { stiffness: 380, damping: 28, mass: 1 });
    const dotScale = new Spring(1, { stiffness: 380, damping: 28, mass: 1 });

    let mode = "rest";
    let pressed = false;
    let hasMoved = false;

    function applyState() {
      const targetSize = mode === "view" ? 88 : mode === "link" ? 54 : 30;
      ringSize.set(targetSize);
      ringScale.set(pressed ? 0.85 : 1);
      dotScale.set(mode === "link" ? 0 : 1);
      ringEl.style.borderWidth = mode === "rest" ? "1px" : "1.5px";
      lookEl.style.opacity = mode === "view" ? "1" : "0";
    }

    const onMove = (e) => {
      if (!hasMoved) {
        hasMoved = true;
        dotX.jump(e.clientX);
        dotY.jump(e.clientY);
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
      } else {
        dotX.set(e.clientX);
        dotY.set(e.clientY);
        ringX.set(e.clientX);
        ringY.set(e.clientY);
      }
      const t = e.target;
      const next = t?.closest?.("a, button, [role=button], summary, label")
        ? "link"
        : t?.closest?.("img, video, [data-cursor=view]")
        ? "view"
        : "rest";
      if (next !== mode) {
        mode = next;
        applyState();
      }
    };

    const onLeave = () => {
      dotX.set(-100);
      dotY.set(-100);
      ringX.set(-100);
      ringY.set(-100);
    };
    const onDown = () => {
      pressed = true;
      applyState();
    };
    const onUp = () => {
      pressed = false;
      applyState();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    cleanupListeners = () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };

    let last = performance.now();
    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05) || 0.016;
      last = now;

      const rx = ringX.step(dt);
      const ry = ringY.step(dt);
      const dx = dotX.step(dt);
      const dy = dotY.step(dt);
      const sz = ringSize.step(dt);
      const rs = ringScale.step(dt);
      const ds = dotScale.step(dt);

      ringEl.style.width = `${sz.toFixed(1)}px`;
      ringEl.style.height = `${sz.toFixed(1)}px`;
      ringEl.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%) scale(${rs.toFixed(3)})`;
      dotEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${ds.toFixed(3)})`;

      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  function sync() {
    if (fineQuery.matches && !reducedQuery.matches) mount();
    else teardown();
  }

  sync();
  fineQuery.addEventListener("change", sync);
  reducedQuery.addEventListener("change", sync);
})();
