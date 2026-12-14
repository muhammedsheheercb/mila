(function () {
  "use strict";

  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const cubicInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function piecewise(v, inp, out) {
    if (v <= inp[0]) return out[0];
    const last = inp.length - 1;
    if (v >= inp[last]) return out[last];
    for (let i = 0; i < last; i++) {
      if (v >= inp[i] && v <= inp[i + 1]) {
        const span = inp[i + 1] - inp[i];
        const t = span === 0 ? 1 : (v - inp[i]) / span;
        return lerp(out[i], out[i + 1], t);
      }
    }
    return out[last];
  }

  function safePiecewise(v, inp, out) {
    const s = [];
    const r = [];
    for (let i = 0; i < inp.length; i++) {
      let n = clamp(inp[i], 0, 1);
      if (s.length && n <= s[s.length - 1]) n = s[s.length - 1] + 1e-4;
      if (n <= 1) {
        s.push(n);
        r.push(out[i]);
      }
    }
    if (s[0] > 0) {
      s.unshift(0);
      r.unshift(r[0]);
    }
    if (s[s.length - 1] < 1) {
      s.push(1);
      r.push(r[r.length - 1]);
    }
    return piecewise(v, s, r);
  }

  // Exact damped spring integrator (matches Framer Motion stiffness/damping/mass)
  class Spring {
    constructor(initial, { stiffness = 300, damping = 40, mass = 0.3 } = {}) {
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
      if (!Number.isFinite(this.value)) {
        this.jump(this.target);
      }
      return this.value;
    }
  }

  // Deterministic PRNG matching original chunks
  function mulberry(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(s, 1664525) + 0x3c6ef35f) >>> 0;
      return s / 0x100000000;
    };
  }

  // ── Live UK (Europe/London) time & Mila opening hours ──
  const WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const HOURS_DATA = [
    { weekday: "monday", label: "Monday", short: "Mon", closed: false, open: "12:00", close: "22:00", openMin: 720, closeMin: 1320 },
    { weekday: "tuesday", label: "Tuesday", short: "Tue", closed: false, open: "12:00", close: "22:00", openMin: 720, closeMin: 1320 },
    { weekday: "wednesday", label: "Wednesday", short: "Wed", closed: false, open: "12:00", close: "22:00", openMin: 720, closeMin: 1320 },
    { weekday: "thursday", label: "Thursday", short: "Thu", closed: false, open: "12:00", close: "22:00", openMin: 720, closeMin: 1320 },
    { weekday: "friday", label: "Friday", short: "Fri", closed: false, open: "12:00", close: "22:00", openMin: 720, closeMin: 1320 },
    { weekday: "saturday", label: "Saturday", short: "Sat", closed: false, open: "12:00", close: "22:00", openMin: 720, closeMin: 1320 },
    { weekday: "sunday", label: "Sunday", short: "Sun", closed: false, open: "12:00", close: "22:00", openMin: 720, closeMin: 1320 }
  ];

  function getUkMoment(now = new Date()) {
    let parts;
    const opts = { weekday: "long", hour: "2-digit", minute: "2-digit", hour12: false };
    try {
      parts = new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "Europe/London" }).formatToParts(now);
    } catch {
      parts = new Intl.DateTimeFormat("en-GB", opts).formatToParts(now);
    }
    const get = (t) => parts.find((p) => p.type === t)?.value || "";
    const weekday = WEEKDAYS.includes(get("weekday").toLowerCase()) ? get("weekday").toLowerCase() : "monday";
    const hour = Number(get("hour")) % 24;
    const minute = Number(get("minute"));
    const minutes = hour * 60 + minute;
    const index = Math.max(0, HOURS_DATA.findIndex((h) => h.weekday === weekday));
    const today = HOURS_DATA[index];
    const timeStr = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

    let status;
    if (minutes >= today.openMin && minutes < today.closeMin) {
      status = { kind: "open", until: today.close, soon: today.closeMin - minutes <= 45 };
    } else if (minutes < today.openMin) {
      status = { kind: "closed", when: "today", time: today.open };
    } else {
      const next = HOURS_DATA[(index + 1) % 7];
      status = { kind: "closed", when: "tomorrow", time: next.open };
    }

    let scene = "afternoon";
    let eyebrow = "Afternoon on the terrace";
    if (hour >= 6 && hour < 12) {
      scene = "morning";
      eyebrow = "Good morning, Didsbury";
    } else if (hour >= 12 && hour < 17) {
      scene = "afternoon";
      eyebrow = "Afternoon on the terrace";
    } else if (hour >= 17 && hour < 22) {
      scene = "dusk";
      eyebrow = "The lanterns are on";
    } else {
      scene = "night";
      eyebrow = "Didsbury is asleep";
    }

    let nowSign = "brunch";
    if (hour < 12) nowSign = "breakfast";
    else if (hour < 15) nowSign = "brunch";
    else if (hour < 18) nowSign = "coffee";
    else nowSign = "dessert";

    return {
      index,
      weekday,
      dayLabel: today.label,
      minutes,
      timeStr,
      status,
      scene,
      eyebrow,
      nowSign,
      arcs: [{ from: today.openMin, to: today.closeMin }]
    };
  }

  // ── 10 3D Dishes Data (exact match to live Mila Cafe) ──
  const AR_DISHES = [
    {
      id: "86047c96-a4ed-4967-9a5d-afe1c42a4682",
      name: "English Breakfast",
      price: "£14.00",
      section: "Breakfast",
      signKey: "breakfast",
      signWord: "Breakfast",
      tone: "var(--color-rose)",
      description: "Two sausage, two slices of turkey bacon, two hash browns, two fried eggs, beans, mushrooms, tomato & sourdough toast.",
      photo: "/assets/images/dishes/english-breakfast.png",
      glb: "/assets/models/english-breakfast.glb"
    },
    {
      id: "36cb3856-f07e-42a1-808d-9ae39ebdc4de",
      name: "Vegetarian English Breakfast [V]",
      price: "£13.00",
      section: "Breakfast",
      signKey: "breakfast",
      signWord: "Breakfast",
      tone: "var(--color-rose)",
      description: "Vegetarian sausage, two eggs, a slice of avocado, grilled tomatoes, beans, mushrooms, and a hash brown served with sourdough toast.",
      photo: "/assets/images/dishes/veg-english-breakfast.png",
      glb: "/assets/models/veg-english-breakfast.glb"
    },
    {
      id: "effbcc75-e988-404d-9c5b-093916a02e99",
      name: "Mila Special Shakshouka",
      price: "£14.00",
      section: "Breakfast",
      signKey: "breakfast",
      signWord: "Breakfast",
      tone: "var(--color-rose)",
      description: "Sujuk, two eggs, tomatoes, peppers, onions, potatoes, and feta cheese, served with fresh pitta bread.",
      photo: "/assets/images/dishes/shakshouka.png",
      glb: "/assets/models/shakshouka.glb"
    },
    {
      id: "ba83e0b7-b682-4584-990d-f703ca3547f9",
      name: "Tabuleh Salad [V]",
      price: "£6.90",
      section: "Appetizers",
      signKey: "brunch",
      signWord: "Brunch",
      tone: "var(--color-teal)",
      description: "Chopped parsley, tomatoes, and onions, mixed with crushed wheat, herbs, olive oil & topped with lemon juice.",
      photo: "/assets/images/dishes/tabuleh-salad.png",
      glb: "/assets/models/tabuleh-salad.glb"
    },
    {
      id: "d04fe967-492f-4ae6-b3fd-3d2e9d177400",
      name: "Fattoush Salad [V]",
      price: "£6.90",
      section: "Appetizers",
      signKey: "brunch",
      signWord: "Brunch",
      tone: "var(--color-teal)",
      description: "A mixture of chopped tomatoes, spring onions, cucumber, radish, herbs, and crispy fried bread, with garlic, topped with fresh lemon juice, a touch of vinegar & olive oil.",
      photo: "/assets/images/dishes/fattoush-salad.png",
      glb: "/assets/models/fattoush-salad.glb"
    },
    {
      id: "a32beae4-b786-4ce6-8c33-d88960064625",
      name: "Mexican Chicken Rice",
      price: "£11.00",
      section: "Mila Lunch",
      signKey: "brunch",
      signWord: "Brunch",
      tone: "var(--color-teal)",
      description: "Grilled chicken, peppers, onions, sweetcorn & herbs.",
      photo: "/assets/images/dishes/mexican-chicken-rice.png",
      glb: "/assets/models/mexican-chicken-rice.glb"
    },
    {
      id: "98ae5176-4bf8-4e1b-8135-0ac5908ccdc3",
      name: "Beef Mexican Rice",
      price: "£12.00",
      section: "Mila Lunch",
      signKey: "brunch",
      signWord: "Brunch",
      tone: "var(--color-teal)",
      description: "Grilled beef, peppers, onions, sweetcorns & herbs.",
      photo: "/assets/images/dishes/beef-mexican-rice.png",
      glb: "/assets/models/beef-mexican-rice.glb"
    },
    {
      id: "0ebd9b01-43b3-423f-82fa-5c2fc4fdef69",
      name: "Beef Taco",
      price: "£14.00",
      section: "Mila Lunch",
      signKey: "brunch",
      signWord: "Brunch",
      tone: "var(--color-teal)",
      description: "A tortilla wrap, filled with grilled beef, spring onions, cheese & salsa. Served with a side of nacho sauce & chips.",
      photo: "/assets/images/dishes/beef-taco.png",
      glb: "/assets/models/beef-taco.glb"
    },
    {
      id: "35dd3271-6aee-4a49-8b9b-2e62320d1093",
      name: "Chicken Burger",
      price: "£11.00",
      section: "Mila Lunch",
      signKey: "brunch",
      signWord: "Brunch",
      tone: "var(--color-teal)",
      description: "Grilled chicken, cheese, tomato, lettuce & Mila's special sauce. Served with chips.",
      photo: "/assets/images/dishes/chicken-burger.png",
      glb: "/assets/models/chicken-burger.glb"
    },
    {
      id: "5f288147-b75d-408a-be02-e0b8fed09803",
      name: "Crunchy Chicken Brioche",
      price: "£12.00",
      section: "Mila Lunch",
      signKey: "brunch",
      signWord: "Brunch",
      tone: "var(--color-teal)",
      description: "Fried chicken, on brioche bread, lettuce, cheese & caesar sauce. Served with nacho sauce & chips.",
      photo: "/assets/images/dishes/crunchy-chicken-brioche.png",
      glb: "/assets/models/crunchy-chicken-brioche.glb"
    }
  ];

  // ── Lenis Smooth Scroll + Global RAF loop ──
  let lenis = null;
  if (!REDUCED && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
  }

  const rafCallbacks = [];
  const lanternSprings = [];
  let lastScrollY = window.scrollY;
  let scrollPower = 0;

  let lastTime = performance.now();
  function mainRaf(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05) || 0.016;
    lastTime = now;

    if (lenis) lenis.raf(now);

    const sy = window.scrollY;
    const vel = (sy - lastScrollY) / Math.max(dt, 0.008);
    lastScrollY = sy;
    const targetPower = clamp(vel / 2200, -1, 1);
    scrollPower += (targetPower - scrollPower) * Math.min(1, dt * 10);

    for (let i = 0; i < lanternSprings.length; i++) {
      const item = lanternSprings[i];
      item.spring.set(scrollPower);
      const val = item.spring.step(dt);
      item.el.style.transform = `rotate(${(-val * 9).toFixed(2)}deg)`;
    }

    for (let i = 0; i < rafCallbacks.length; i++) {
      rafCallbacks[i](dt, now);
    }
    requestAnimationFrame(mainRaf);
  }
  requestAnimationFrame(mainRaf);

  function registerLanternSway(el) {
    if (REDUCED || !el) return;
    lanternSprings.push({
      el,
      spring: new Spring(0, { stiffness: 40, damping: 6, mass: 1.2 })
    });
  }

  // ── 1. HEADER / NAV ──
  const header = document.querySelector("body > header");
  if (header) {
    const scrolledCls = [
      "h-14",
      "bg-ink/95",
      "shadow-[0_1px_0_rgb(255_255_255/0.06),0_12px_30px_-18px_rgb(0_0_0/0.8)]",
      "backdrop-blur"
    ];
    const topCls = ["h-16", "bg-transparent", "sm:h-20"];
    let isScrolled = false;
    function updateHeader() {
      const next = window.scrollY > 24;
      if (next === isScrolled) return;
      isScrolled = next;
      if (next) {
        header.classList.remove(...topCls);
        header.classList.add(...scrolledCls);
      } else {
        header.classList.remove(...scrolledCls);
        header.classList.add(...topCls);
      }
    }
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  // ── 2. HERO + CIRCLE WIPE ("Inside Mila") ──
  const heroSection = document.querySelector('section[aria-label="Welcome to Mila"]');
  if (heroSection) {
    const sticky = heroSection.firstElementChild;
    const bgMotion = sticky.children[0];
    const copyOverlay = sticky.children[1];
    const irisOverlay = sticky.children[2];

    const videoWrap = bgMotion.querySelector("video")?.parentElement;
    const videoEl = bgMotion.querySelector("video");
    const darkScrollOverlay = bgMotion.children[1];

    // Add initial opening dark fade overlay (#0b0d14, opacity 0.5 -> 0 over 2.2s)
    if (!REDUCED) {
      const openScrim = document.createElement("div");
      openScrim.setAttribute("aria-hidden", "true");
      openScrim.className = "pointer-events-none absolute inset-0 bg-[#0b0d14]";
      openScrim.style.opacity = "0.5";
      openScrim.style.transition = "opacity 2.2s cubic-bezier(0.16, 1, 0.3, 1)";
      bgMotion.children[0].appendChild(openScrim);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          openScrim.style.opacity = "0";
        });
      });
    }

    // Video fade-in on playing
    if (videoEl && videoWrap) {
      videoEl.muted = true;
      videoEl.defaultMuted = true;
      const showVid = () => {
        videoWrap.style.opacity = "1";
      };
      videoEl.addEventListener("playing", showVid);
      if (!videoEl.paused && videoEl.currentTime > 0) showVid();
      videoEl.play().catch(() => {});
      // Fallback if autoplay delayed
      setTimeout(showVid, 400);
    }

    // Live UK status & time-of-day eyebrow in hero
    const moment = getUkMoment();
    const eyebrowP = copyOverlay.querySelector("p.text-gold-hi");
    if (eyebrowP) eyebrowP.textContent = moment.eyebrow;

    const rightBlock = copyOverlay.querySelector(".max-w-sm");
    if (rightBlock) {
      const statusP = rightBlock.firstElementChild;
      if (statusP && statusP.tagName === "P") {
        const dotClass =
          moment.status.kind === "open"
            ? "bg-[#5fd08a] shadow-[0_0_10px_#5fd08a]"
            : "bg-cream/40";
        const label =
          moment.status.kind === "open"
            ? `Open now · until ${moment.status.until}`
            : `Closed · opens ${moment.status.when} ${moment.status.time}`;
        statusP.innerHTML = `<span class="size-2 rounded-full ${dotClass}"></span>${label}`;
      }
    }

    // Hero entrance animations (exact delays & easing from 22bfm8gfosf0c.js)
    const titleWordSpans = copyOverlay.querySelectorAll("h1 > span > span");
    if (REDUCED) {
      if (eyebrowP) { eyebrowP.style.opacity = "1"; eyebrowP.style.transform = "none"; }
      if (rightBlock) { rightBlock.style.opacity = "1"; rightBlock.style.transform = "none"; }
      titleWordSpans.forEach((w) => { w.style.transform = "translateY(0%)"; });
    } else {
      if (eyebrowP) {
        eyebrowP.style.transition = "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.4s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.4s";
      }
      if (rightBlock) {
        rightBlock.style.transition = "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.9s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.9s";
      }
      titleWordSpans.forEach((w, i) => {
        w.style.transition = `transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${(1.1 + i * 0.07).toFixed(2)}s`;
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (eyebrowP) { eyebrowP.style.opacity = "1"; eyebrowP.style.transform = "translateY(0px)"; }
          if (rightBlock) { rightBlock.style.opacity = "1"; rightBlock.style.transform = "translateY(0px)"; }
          titleWordSpans.forEach((w) => { w.style.transform = "translateY(0%)"; });
        });
      });
    }

    // Iris children
    const irisInner = irisOverlay.firstElementChild;
    const tileRingSvg = irisInner.querySelector("svg");
    const platesWrap = irisInner.children[1];
    const plateEls = platesWrap ? Array.from(platesWrap.children) : [];
    const plateSpecs = [
      { r: -8, depth: -70 },
      { r: 10, depth: 40 },
      { r: 12, depth: -40 },
      { r: -12, depth: 70 }
    ];
    const insideMilaContent = irisInner.querySelector(".relative.max-w-6xl");
    const signBadges = insideMilaContent ? Array.from(insideMilaContent.querySelectorAll("ul > li")) : [];

    // Inject center "Mila Café" foil badge inside iris (present on client in original)
    const irisBadge = document.createElement("div");
    irisBadge.setAttribute("aria-hidden", "true");
    irisBadge.className = "pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center will-change-transform";
    irisBadge.style.opacity = "0";
    irisBadge.innerHTML = `<span class="foil font-display font-semibold leading-none">Mila</span><span class="font-bold uppercase text-gold" style="letter-spacing:0.18em">Café</span>`;
    irisInner.insertBefore(irisBadge, insideMilaContent);

    let frame = { bx: 720, by: 414, br: 45, full: 20 };
    function computeHeroFrame() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const bx = w / 2;
      const by = 0.46 * h;
      const br = 0.05 * Math.min(w, h);
      const o = Math.hypot(bx, Math.max(by, h - by));
      frame = { bx, by, br, full: (o / br) * 1.04 };
      bgMotion.style.transformOrigin = `${bx}px ${by}px`;
      irisBadge.style.left = `${bx}px`;
      irisBadge.style.top = `${by}px`;
      irisBadge.children[0].style.fontSize = `${(0.78 * br).toFixed(1)}px`;
      irisBadge.children[1].style.fontSize = `${(0.24 * br).toFixed(1)}px`;
      irisBadge.children[1].style.marginTop = `${(0.08 * br).toFixed(1)}px`;
    }
    computeHeroFrame();
    window.addEventListener("resize", computeHeroFrame);

    const heroSpring = new Spring(0, { stiffness: 320, damping: 42, mass: 0.3 });

    function getHeroProgress() {
      const rect = heroSection.getBoundingClientRect();
      const span = Math.max(1, heroSection.offsetHeight - window.innerHeight);
      return clamp(-rect.top / span, 0, 1);
    }

    heroSpring.jump(getHeroProgress());

    rafCallbacks.push((dt) => {
      const raw = getHeroProgress();
      heroSpring.set(raw);
      const g = REDUCED ? raw : heroSpring.step(dt);

      // Pause/resume video at g > 0.42
      if (videoEl) {
        if (g > 0.42 && !videoEl.paused) videoEl.pause();
        else if (g <= 0.42 && videoEl.paused) videoEl.play().catch(() => {});
      }

      // Video scale & dark scrim
      const bgScale = piecewise(g, [0, 0.4, 1], [1, 1.12, 1.12]);
      bgMotion.style.transform = `scale(${bgScale.toFixed(4)})`;
      if (darkScrollOverlay) {
        darkScrollOverlay.style.opacity = piecewise(g, [0, 0.08, 0.4, 1], [0, 0.1, 0.55, 0.55]).toFixed(3);
      }

      // Hero copy fade out
      const copyOp = piecewise(g, [0, 0.1, 1], [1, 0, 0]);
      const copyY = piecewise(g, [0, 0.12, 1], [0, 60, 60]);
      copyOverlay.style.opacity = copyOp.toFixed(3);
      copyOverlay.style.transform = `translateY(${copyY.toFixed(1)}px)`;

      // Circle wipe
      const base = 1 + 0.12 * Math.min(1, g / 0.4);
      const T = base + (frame.full - base) * Math.pow(clamp((g - 0.05) / 0.35, 0, 1), 2.4);
      const rad = (frame.br * T).toFixed(1);
      const clip = `circle(${rad}px at ${frame.bx}px ${frame.by}px)`;
      irisOverlay.style.clipPath = clip;
      irisOverlay.style.webkitClipPath = clip;
      irisOverlay.style.opacity = piecewise(g, [0, 0.03, 0.08, 1], [0, 0, 1, 1]).toFixed(3);

      // Center Mila Cafe foil badge
      const badgeOp = piecewise(g, [0, 0.04, 0.09, 0.26, 0.36, 1], [0, 0, 1, 1, 0, 0]);
      irisBadge.style.opacity = badgeOp.toFixed(3);
      irisBadge.style.transform = `scale(${T.toFixed(3)})`;

      // Background TileRing rotation
      if (tileRingSvg) {
        const rot = piecewise(g, [0, 1], [-40, 40]);
        tileRingSvg.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      }

      // Inside Mila content
      if (insideMilaContent) {
        const sc = piecewise(g, [0, 0.34, 0.56, 1], [0.86, 0.86, 1, 1]);
        const op = piecewise(g, [0, 0.34, 0.52, 1], [0, 0, 1, 1]);
        insideMilaContent.style.opacity = op.toFixed(3);
        insideMilaContent.style.transform = `scale(${sc.toFixed(4)})`;
      }

      // 4 floating dish plates
      for (let i = 0; i < plateEls.length; i++) {
        const el = plateEls[i];
        const spec = plateSpecs[i] || { r: 0, depth: 0 };
        const c = 0.3 + 0.035 * i;
        const m = piecewise(g, [0, c, c + 0.06, 1], [0, 0, 1, 1]);
        const sc = piecewise(g, [0, c, c + 0.14, 1], [0.55, 0.55, 1, 1]);
        const rot = piecewise(g, [0, c, c + 0.16, 1], [spec.r - 34, spec.r - 34, spec.r, spec.r + 6]);
        const y = piecewise(g, [0, c, c + 0.14, 1], [1.6 * spec.depth, 1.6 * spec.depth, 0, -0.5 * spec.depth]);
        el.style.opacity = m.toFixed(3);
        el.style.transform = `translateY(${y.toFixed(1)}px) scale(${sc.toFixed(4)})`;
        const plateSpan = el.children[1];
        if (plateSpan) plateSpan.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      }

      // 4 sign badges inside "Inside Mila"
      for (let i = 0; i < signBadges.length; i++) {
        const li = signBadges[i];
        const l = 0.44 + 0.04 * i;
        const y = piecewise(g, [0, l, l + 0.08, 1], [40, 40, 0, 0]);
        const rx = piecewise(g, [0, l, l + 0.08, 1], [-80, -80, 0, 0]);
        const op = piecewise(g, [0, l, l + 0.04, 1], [0, 0, 1, 1]);
        li.style.opacity = op.toFixed(3);
        li.style.transform = `perspective(600px) translateY(${y.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg)`;
      }
    });
  }

  // ── 3. THE DAY AT MILA (#day) ──
  const daySection = document.getElementById("day");
  if (daySection) {
    const END_P = 0.87; // 0.07 + 0.8
    const M_END = (i) => 0.07 + 0.2 * i + 0.2;
    const sticky = daySection.querySelector(".sticky");

    // 4 background clip-path layers + sun glow
    const stickyKids = Array.from(sticky.children);
    const bgLayers = stickyKids.slice(0, 4);
    const sunGlow = stickyKids[4];
    const gridWrap = stickyKids[6];

    const headArea = gridWrap.children[0];
    const ringArea = gridWrap.children[1];
    const bodyArea = gridWrap.children[2];
    const chipsNav = gridWrap.children[3];

    const headPanels = Array.from(headArea.children); // 0..3 chapters + 4 summary
    const bodyPanels = Array.from(bodyArea.children); // 0..3 chapters + 4 summary

    // Extract letter spans & sign sheen for each of the 4 chapter heads
    const headDetails = headPanels.slice(0, 4).map((panel) => {
      const rotateBox = panel.children[1];
      const h3 = rotateBox ? rotateBox.querySelector("h3") : null;
      const letters = h3 ? Array.from(h3.querySelectorAll('span.inline-block')) : [];
      const sheen = h3 ? h3.querySelector('[class*="dial-module__"][class*="__sheen"]') : null;
      return { panel, rotateBox, letters, sheen };
    });

    // Ring elements
    const dialMotionBox = ringArea.firstElementChild;
    const dialKids = Array.from(dialMotionBox.children);
    const dialRingOuter = dialKids[0]; // ex
    const dialHandWrap = dialRingOuter ? dialRingOuter.lastElementChild : null;
    const dialQuadrants = dialRingOuter ? Array.from(dialRingOuter.children).slice(1, 5) : [];

    // Dish plates inside dialMotionBox:
    // After dialRingOuter (index 0), there are alternating (orbitGroup, mainPlate) for each chapter, and finally milaMedallion (last child)
    const milaMedallion = dialKids[dialKids.length - 1];
    const platePairs = [];
    for (let i = 0; i < 4; i++) {
      const orbitOuter = dialKids[1 + i * 2];
      const mainOuter = dialKids[2 + i * 2];
      const orbitInner = orbitOuter ? orbitOuter.firstElementChild : null;
      const miniPlates = orbitInner ? Array.from(orbitInner.children) : [];
      const mainTilt = mainOuter ? mainOuter.firstElementChild : null;
      const mainIdle = mainTilt ? mainTilt.firstElementChild : null;
      const mainPlateRotate = mainIdle ? mainIdle.firstElementChild : null;
      const mainSheen = mainPlateRotate ? mainPlateRotate.querySelector('[class*="__sheen"]') : null;
      const mainRim = mainPlateRotate ? mainPlateRotate.querySelector('[class*="__rim"]') : null;
      platePairs.push({ orbitOuter, orbitInner, miniPlates, mainOuter, mainTilt, mainIdle, mainPlateRotate, mainSheen, mainRim });
    }

    // Add "See it in 3D" button on Breakfast main plate (English Breakfast)
    if (platePairs[0]?.mainOuter) {
      const arBtnWrap = document.createElement("div");
      arBtnWrap.className = "absolute left-1/2 top-[108%] z-10 -translate-x-1/2 !pointer-events-auto [&_*]:!pointer-events-auto transition-opacity duration-300";
      arBtnWrap.innerHTML = `<button type="button" aria-label="See English Breakfast in 3D" class="group/ar inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-3.5 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-gold-hi shadow-[0_0.6rem_1.2rem_-0.6rem_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(236_200_119/0.45)] transition-[transform,box-shadow] duration-300 ease-out-expo [font-stretch:115%] hover:-translate-y-0.5 hover:shadow-[0_0.8rem_1.4rem_-0.6rem_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(236_200_119/0.9)]"><svg viewBox="0 0 24 24" aria-hidden="true" class="size-4 transition-transform duration-500 group-hover/ar:rotate-[30deg]"><path d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><path d="M4 7.2 12 11.6l8-4.4M12 11.6v9.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg>See it in 3D</button>`;
      arBtnWrap.querySelector("button").addEventListener("click", (e) => {
        e.stopPropagation();
        openArModal(AR_DISHES[0]);
      });
      platePairs[0].mainOuter.appendChild(arBtnWrap);
      platePairs[0].arBtnWrap = arBtnWrap;
    }

    // Background atmospheric layers
    const bgAtmo = bgLayers.map((layer) => {
      const atmo = layer.firstElementChild;
      const auraMouse = atmo ? atmo.firstElementChild : null;
      const auraScroll = auraMouse ? auraMouse.firstElementChild : null;
      return { layer, atmo, auraMouse, auraScroll };
    });

    // Chips nav
    const mobileProgressFill = chipsNav ? chipsNav.querySelector("div > div") : null;
    const chipItems = chipsNav ? Array.from(chipsNav.querySelectorAll("ul > li")) : [];

    // Mouse parallax springs (desktop >= 1024px)
    const ptrX = new Spring(0, { stiffness: 90, damping: 16, mass: 0.6 });
    const ptrY = new Spring(0, { stiffness: 90, damping: 16, mass: 0.6 });
    sticky.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
      ptrX.set(clamp((e.clientX / window.innerWidth - 0.5) * 2, -1, 1));
      ptrY.set(clamp((e.clientY / window.innerHeight - 0.5) * 2, -1, 1));
    });
    sticky.addEventListener("pointerleave", () => {
      ptrX.set(0);
      ptrY.set(0);
    });

    const mSpring = new Spring(0.105, { stiffness: 300, damping: 40, mass: 0.3 });
    const hSpring = new Spring(0.105, { stiffness: 220, damping: 22, mass: 0.45 });

    function getDayProgress() {
      const rect = daySection.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(1, daySection.offsetHeight - vh);
      const raw = clamp(-rect.top / span, 0, 1);
      const entry = clamp((vh - rect.top) / vh, 0, 1);
      const inView = rect.top < vh * 1.1 && rect.bottom > -vh * 0.1;
      return { p: 0.105 + 0.895 * raw, entry, inView };
    }

    const initDay = getDayProgress();
    mSpring.jump(initDay.p);
    hSpring.jump(initDay.p);

    let lastActiveChapter = -1;

    rafCallbacks.push((dt) => {
      const { p: pTarget, entry, inView } = getDayProgress();
      mSpring.set(pTarget);
      hSpring.set(pTarget);
      const m = REDUCED ? pTarget : mSpring.step(dt);
      const h = REDUCED ? pTarget : hSpring.step(dt);
      const px = ptrX.step(dt);
      const py = ptrY.step(dt);

      const active = m >= END_P ? 4 : Math.max(0, Math.min(3, Math.floor((m - 0.07) / 0.2)));

      // 1. Background clip-path layers & atmospheric parallax
      for (let i = 0; i < 4; i++) {
        const l = 0.07 + 0.2 * i;
        const eEnd = i === 3 ? END_P : M_END(i);
        const rad = i === 0 ? 150 : safePiecewise(m, [l - 0.035, l + 0.035], [0, 150]);
        const clip = `circle(${rad.toFixed(2)}vmax at var(--cx) var(--cy))`;
        bgAtmo[i].layer.style.clipPath = clip;
        bgAtmo[i].layer.style.webkitClipPath = clip;

        const near = inView && Math.abs(active - i) <= 1;
        const playing = inView && active === i;
        if (bgAtmo[i].atmo) {
          bgAtmo[i].atmo.classList.toggle("hidden", !near);
          bgAtmo[i].atmo.classList.toggle("dial-module__z7GKtq__paused", !playing);
        }
        if (bgAtmo[i].auraMouse) {
          bgAtmo[i].auraMouse.style.transform = `translate3d(${(-26 * px).toFixed(1)}px, ${(-18 * py).toFixed(1)}px, 0)`;
        }
        if (bgAtmo[i].auraScroll) {
          const ay = safePiecewise(m, [l - 0.035, eEnd + 0.035], [6, -6]);
          const asc = safePiecewise(m, [l - 0.035, eEnd + 0.035], [1.12, 1]);
          bgAtmo[i].auraScroll.style.transform = `translateY(${ay.toFixed(2)}%) scale(${asc.toFixed(4)})`;
        }
      }

      // 2. Ambient sun glow
      if (sunGlow) {
        const sx = safePiecewise(m, [0, 1], [-35, 45]);
        const sy = safePiecewise(m, [0, 0.5, 1], [30, -25, 35]);
        const sop = safePiecewise(m, [0, 0.105, END_P, 1], [0, 0.55, 0.8, 0.6]);
        sunGlow.style.transform = `translate3d(${sx.toFixed(2)}vw, ${sy.toFixed(2)}svh, 0)`;
        sunGlow.style.opacity = sop.toFixed(3);
      }

      // 3. Dial container scale & y + ring rotation + hand rotation + quadrants
      if (dialMotionBox) {
        const dScale = safePiecewise(m, [0, 0.105, END_P, 1], [0.78, 1, 1, 0.94]);
        const dY = safePiecewise(m, [0, 1], [4, -4]);
        dialMotionBox.style.transform = `translateY(${dY.toFixed(2)}%) scale(${dScale.toFixed(4)})`;
      }
      if (dialRingOuter) {
        const rot = safePiecewise(
          m,
          [0, 0.105, M_END(0) - 0.035, 0.305, M_END(1) - 0.035, 0.505, M_END(2) - 0.035, 0.705, END_P, 1],
          [40, -45, -45, -135, -135, -225, -225, -315, -315, -345]
        );
        dialRingOuter.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      }
      if (dialHandWrap) {
        const handRot = safePiecewise(m, [0.07, END_P, 1], [0, 360, 372]);
        dialHandWrap.style.transform = `rotate(${handRot.toFixed(2)}deg)`;
      }
      for (let i = 0; i < dialQuadrants.length; i++) {
        const n = 0.07 + 0.2 * i;
        const l = M_END(i);
        const qOp = safePiecewise(
          m,
          [n - 0.035, n + 0.035, l - 0.035, l + 0.035, END_P + 0.02, END_P + 0.07],
          [0.26, 1, 1, i === 3 ? 1 : 0.26, i === 3 ? 1 : 0.26, 1]
        );
        const arcOp = safePiecewise(m, [n - 0.035, n + 0.035, l - 0.035, l + 0.035], [0, 1, 1, 0]);
        dialQuadrants[i].style.opacity = qOp.toFixed(3);
        const arcSvg = dialQuadrants[i].children[1];
        if (arcSvg) arcSvg.style.opacity = arcOp.toFixed(3);
      }

      // 4. Chapter heads, letters, bodies (0..3)
      for (let i = 0; i < 4; i++) {
        const a = 0.07 + 0.2 * i;
        const sEnd = i === 3 ? END_P : M_END(i);
        const r = [a - 0.035, a + 0.035, sEnd - 0.035, sEnd + 0.035];
        const op = safePiecewise(m, [a + 0.00175, a + 0.0245, sEnd - 0.0245, sEnd - 0.00175], [0, 1, 1, 0]);
        const y = safePiecewise(m, r, [70, 0, -18, -80]);
        const rx = safePiecewise(m, r, [-88, 0, 0, 55]);

        const hd = headDetails[i];
        if (hd) {
          hd.panel.style.opacity = op.toFixed(3);
          hd.panel.style.transform = `translateY(${y.toFixed(1)}px)`;
          hd.panel.style.pointerEvents = active === i ? "auto" : "none";
          if (hd.rotateBox) {
            hd.rotateBox.style.transform = `perspective(900px) rotateX(${rx.toFixed(1)}deg)`;
          }
          // Per-letter reveal
          const lp = i === 0 ? entry : m;
          const from = i === 0 ? 0.3 : 0.07 + 0.2 * i + 0.00175;
          const span = i === 0 ? 0.6 : 0.07;
          const o = 0.45 * span;
          const len = hd.letters.length;
          const step = len > 1 ? (span - o) / (len - 1) : 0;
          for (let k = 0; k < len; k++) {
            const prog = safePiecewise(lp, [from + k * step, from + k * step + o], [0, 1]);
            const inv = 1 - prog;
            const ly = (inv * inv * 0.62).toFixed(3);
            const lrx = -(inv * inv * 96);
            const lop = Math.min(1, 2.2 * prog);
            hd.letters[k].style.transform = `translateY(${ly}em) rotateX(${lrx.toFixed(1)}deg)`;
            hd.letters[k].style.opacity = lop.toFixed(3);
          }
          if (hd.sheen) {
            hd.sheen.classList.toggle("dial-module__z7GKtq__sheenOn", inView && active === i);
          }
        }

        const bp = bodyPanels[i];
        if (bp) {
          bp.style.opacity = op.toFixed(3);
          bp.style.transform = `translateY(${y.toFixed(1)}px)`;
          bp.style.pointerEvents = active === i ? "auto" : "none";
        }
      }

      // 5. Summary state (index 4: "The whole day, on one menu." + Mila medallion)
      const sumOp = safePiecewise(m, [END_P + 0.005, END_P + 0.04], [0, 1]);
      const sumY = safePiecewise(m, [END_P, END_P + 0.06, 1], [60, 0, -10]);
      if (headPanels[4]) {
        headPanels[4].style.opacity = sumOp.toFixed(3);
        headPanels[4].style.transform = `translateY(${sumY.toFixed(1)}px)`;
        headPanels[4].style.pointerEvents = active === 4 ? "auto" : "none";
      }
      if (bodyPanels[4]) {
        bodyPanels[4].style.opacity = sumOp.toFixed(3);
        bodyPanels[4].style.transform = `translateY(${sumY.toFixed(1)}px)`;
        bodyPanels[4].style.pointerEvents = active === 4 ? "auto" : "none";
      }
      if (milaMedallion) {
        const medOp = safePiecewise(m, [END_P + 0.01, END_P + 0.06], [0, 1]);
        const medSc = safePiecewise(m, [END_P, END_P + 0.08, 1], [0.6, 1, 1.04]);
        milaMedallion.style.opacity = medOp.toFixed(3);
        milaMedallion.style.transform = `scale(${medSc.toFixed(4)})`;
      }

      // 6. Main dish plates & orbiting mini-plates (driven by hSpring)
      for (let i = 0; i < 4; i++) {
        const pp = platePairs[i];
        const s = 0.07 + 0.2 * i;
        const e = i === 3 ? END_P : M_END(i);
        const live = inView && active === i;

        if (pp.mainOuter) {
          const x = [s, s + 0.035, e - 0.035, e];
          const pyPct = safePiecewise(h, x, [70, 0, -4, -70]);
          const pRot = safePiecewise(h, x, [-38, 0, 6, 34]);
          const pSc = safePiecewise(h, x, [0.7, 1, 1, 0.78]);
          const pOp = safePiecewise(h, [s, s + 0.01575, e - 0.01575, e], [0, 1, 1, 0]);
          pp.mainOuter.style.opacity = pOp.toFixed(3);
          pp.mainOuter.style.transform = `translateY(${pyPct.toFixed(2)}%) scale(${pSc.toFixed(4)})`;
          if (pp.mainTilt) {
            pp.mainTilt.style.transform = `perspective(1100px) rotateX(${(-9 * py).toFixed(2)}deg) rotateY(${(9 * px).toFixed(2)}deg)`;
          }
          if (pp.mainIdle) {
            pp.mainIdle.classList.toggle("dial-module__z7GKtq__paused", !live);
          }
          if (pp.mainPlateRotate) {
            pp.mainPlateRotate.style.transform = `rotate(${pRot.toFixed(2)}deg)`;
          }
          if (pp.mainSheen) pp.mainSheen.classList.toggle("dial-module__z7GKtq__sheenOn", live);
          if (pp.mainRim) pp.mainRim.classList.toggle("dial-module__z7GKtq__rimOn", live);
          if (pp.arBtnWrap) {
            pp.arBtnWrap.style.opacity = live ? "1" : "0";
            pp.arBtnWrap.style.pointerEvents = live ? "auto" : "none";
          }
        }

        if (pp.orbitOuter && pp.orbitInner) {
          const oRot = safePiecewise(h, [s, s + 0.035, e - 0.035, e], [-70, 0, 22, 90]);
          const oOp = safePiecewise(h, [s, s + 0.014, e - 0.0175, e], [0, 1, 1, 0]);
          pp.orbitOuter.style.transform = `translate3d(${(22 * px).toFixed(1)}px, ${(16 * py).toFixed(1)}px, 0)`;
          pp.orbitInner.style.transform = `rotate(${oRot.toFixed(2)}deg)`;
          pp.orbitInner.style.opacity = oOp.toFixed(3);
          pp.orbitInner.classList.toggle("dial-module__z7GKtq__paused", !live);

          for (let k = 0; k < pp.miniPlates.length; k++) {
            const off = 0.012 * k;
            const mSc = safePiecewise(h, [s + off, s + 0.035 + off, e - 0.035, e - off], [0.2, 1, 1, 0.3]);
            pp.miniPlates[k].style.transform = `scale(${mSc.toFixed(4)})`;
          }
        }
      }

      // 7. Chips nav + mobile progress bar
      if (mobileProgressFill) {
        const bar = safePiecewise(m, [0.07, END_P], [0, 1]);
        mobileProgressFill.style.transform = `scaleX(${bar.toFixed(4)})`;
      }
      if (active !== lastActiveChapter) {
        lastActiveChapter = active;
        chipItems.forEach((li, idx) => {
          const isLit = active === idx || active === 4;
          const a = li.querySelector("a");
          if (!a) return;
          if (active === idx) a.setAttribute("aria-current", "step");
          else a.removeAttribute("aria-current");
          const barSpan = a.children[0];
          const mobLabel = a.children[1];
          const deskSign = a.children[2];
          if (barSpan) barSpan.style.opacity = isLit ? "1" : "0.35";
          if (mobLabel) {
            mobLabel.classList.toggle("opacity-100", isLit);
            mobLabel.classList.toggle("opacity-60", !isLit);
          }
          if (deskSign) {
            deskSign.classList.toggle("-translate-y-1", isLit);
            deskSign.classList.toggle("opacity-100", isLit);
            deskSign.classList.toggle("opacity-55", !isLit);
            deskSign.style.boxShadow = isLit
              ? "inset 0 0 0 1px rgb(255 255 255 / 0.5), 0 0.2em 0 rgb(0 0 0 / 0.25), 0 0.6em 1em -0.3em rgb(0 0 0 / 0.5)"
              : "";
          }
        });
      }
    });
  }

  // ── 4. AR MODAL (ArHost for "See it in 3D" chips) ──
  let arModalEl = null;
  function closeArModal() {
    if (arModalEl) {
      arModalEl.remove();
      arModalEl = null;
      document.body.style.overflow = "";
    }
  }
  function openArModal(dish) {
    closeArModal();
    document.body.style.overflow = "hidden";
    const modal = document.createElement("div");
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", `${dish.name} in 3D`);
    modal.className = "fixed inset-0 z-[85] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md";
    modal.innerHTML = `
      <div class="relative flex h-[min(86svh,44rem)] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] bg-[#141210] text-cream ring-1 ring-gold/30 shadow-2xl">
        <div class="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p class="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-gold-hi">${dish.section}</p>
            <h3 class="font-display text-2xl font-medium">${dish.name} <span class="ml-2 text-lg text-gold-hi">${dish.price}</span></h3>
          </div>
          <button type="button" aria-label="Close 3D viewer" class="grid size-11 place-items-center rounded-full bg-white/10 text-xl text-cream hover:bg-gold-hi hover:text-ink transition-colors">×</button>
        </div>
        <div class="relative flex-1 bg-[radial-gradient(60%_60%_at_50%_45%,#2c231b,#0d0b09)]" data-lenis-prevent="true">
          <model-viewer
            src="${dish.glb}"
            alt="3D scan of ${dish.name}"
            camera-controls
            camera-orbit="25deg 64deg 122%"
            min-camera-orbit="auto 0deg 60%"
            max-camera-orbit="auto 82deg 150%"
            field-of-view="24deg"
            auto-rotate
            auto-rotate-delay="1500"
            rotation-per-second="14deg"
            shadow-intensity="1.6"
            shadow-softness="0.55"
            exposure="1.12"
            tone-mapping="aces"
            environment-image="neutral"
            ar
            style="width:100%;height:100%;background:transparent;--poster-color:transparent">
          </model-viewer>
        </div>
        <div class="border-t border-white/10 px-6 py-3 text-center text-xs uppercase tracking-[0.2em] text-cream/65">Drag to rotate · Pinch or scroll to zoom</div>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeArModal();
    });
    modal.querySelector("button").addEventListener("click", closeArModal);
    document.body.appendChild(modal);
    arModalEl = modal;
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && arModalEl) closeArModal();
  });

  // ── 5. MILA'S DISHES IN 3D (#in-3d) ──
  const section3d = document.getElementById("in-3d");
  if (section3d) {
    const CAMERAS = {
      table: { label: "Table", orbit: "25deg 64deg 122%" },
      above: { label: "Above", orbit: "0deg 0deg 118%" },
      close: { label: "Close", orbit: "35deg 52deg 78%" }
    };
    const pad2 = (n) => String(n).padStart(2, "0");

    const carousel = section3d.querySelector('[aria-roledescription="carousel"]');
    const stageArea = carousel ? carousel.querySelector('[data-cursor="view"]') : null;
    const lanternEl = carousel ? carousel.querySelector(".origin-top") : null;
    registerLanternSway(lanternEl);

    const counterSpan = carousel ? carousel.querySelector(".tabular-nums") : null;
    const camGroup = carousel ? carousel.querySelector('[role="radiogroup"]') : null;
    const camButtons = camGroup ? Array.from(camGroup.querySelectorAll('[role="radio"]')) : [];
    const cardBox = carousel ? carousel.querySelector("h3")?.parentElement : null;
    const prevBtn = section3d.querySelector('[aria-label="Previous dish"]');
    const nextBtn = section3d.querySelector('[aria-label="Next dish"]');
    const dotBtns = Array.from(section3d.querySelectorAll('[role="tablist"] [role="tab"]'));
    const thumbList = section3d.querySelector("ul.snap-x");
    const thumbBtns = thumbList ? Array.from(thumbList.querySelectorAll("button")) : [];

    // Locate the stage plate fallback & model container
    const stageMotionItem = stageArea ? stageArea.children[1] : null;
    const plateFallback = stageMotionItem ? stageMotionItem.children[0] : null;
    const modelHost = stageMotionItem ? stageMotionItem.children[1] : null;
    const plateImg = plateFallback ? plateFallback.querySelector("img") : null;

    // Add drag hint ("Drag to turn · swipe for the next")
    const dragHint = document.createElement("div");
    dragHint.className = "pointer-events-none absolute left-1/2 top-[25%] flex -translate-x-1/2 flex-col items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-cream/80 [font-stretch:115%] transition-opacity duration-500";
    dragHint.style.opacity = "0";
    dragHint.innerHTML = `<svg viewBox="0 0 48 24" class="h-6 w-12 text-gold-hi" aria-hidden="true" style="animation:mila-hint-x 2.4s ease-in-out infinite"><path d="M6 12h36M6 12l6-6M6 12l6 6M42 12l-6-6M42 12l-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>Drag to turn · swipe for the next`;
    if (carousel) carousel.appendChild(dragHint);

    // Inject keyframes for hint & smooth transitions
    const style3d = document.createElement("style");
    style3d.textContent = `@keyframes mila-hint-x { 0%,100% { transform: translateX(-10px); } 50% { transform: translateX(10px); } }`;
    document.head.appendChild(style3d);

    let activeIdx = 0;
    let activeCam = "table";
    let modelMounted = false;
    let userInteracted = false;

    function updateCamUI() {
      const keys = ["table", "above", "close"];
      camButtons.forEach((btn, i) => {
        const key = keys[i];
        const on = key === activeCam;
        btn.setAttribute("aria-checked", String(on));
        btn.classList.toggle("text-ink", on);
        btn.classList.toggle("text-cream/75", !on);
        let pill = btn.querySelector("span.bg-gold-hi");
        if (on && !pill) {
          pill = document.createElement("span");
          pill.className = "absolute inset-0 rounded-full bg-gold-hi";
          btn.insertBefore(pill, btn.firstChild);
        } else if (!on && pill) {
          pill.remove();
        }
      });
      const mv = modelHost ? modelHost.querySelector("model-viewer") : null;
      if (mv) {
        mv.setAttribute("camera-orbit", CAMERAS[activeCam].orbit);
        if (!REDUCED && activeCam !== "above") mv.setAttribute("auto-rotate", "");
        else mv.removeAttribute("auto-rotate");
      }
    }

    function mountModelForDish(dish) {
      if (!modelHost || !modelMounted) return;
      modelHost.style.opacity = "0";
      if (plateFallback) plateFallback.style.opacity = "1";
      dragHint.style.opacity = "0";

      modelHost.innerHTML = "";
      const mv = document.createElement("model-viewer");
      mv.setAttribute("data-dish", dish.id);
      mv.setAttribute("src", dish.glb);
      mv.setAttribute("alt", `A 3D scan of ${dish.name}. Drag to turn it.`);
      mv.setAttribute("camera-controls", "");
      mv.setAttribute("camera-orbit", CAMERAS[activeCam].orbit);
      mv.setAttribute("min-camera-orbit", "auto 0deg 60%");
      mv.setAttribute("max-camera-orbit", "auto 82deg 150%");
      mv.setAttribute("field-of-view", "24deg");
      mv.setAttribute("interpolation-decay", "120");
      if (!REDUCED && activeCam !== "above") mv.setAttribute("auto-rotate", "");
      mv.setAttribute("auto-rotate-delay", "3000");
      mv.setAttribute("rotation-per-second", "12deg");
      mv.setAttribute("interaction-prompt", "none");
      mv.setAttribute("shadow-intensity", "1.6");
      mv.setAttribute("shadow-softness", "0.55");
      mv.setAttribute("exposure", "1.12");
      mv.setAttribute("tone-mapping", "aces");
      mv.setAttribute("environment-image", "neutral");
      mv.setAttribute("touch-action", "pan-y");
      mv.setAttribute("loading", "eager");
      mv.style.cssText = "width:100%;height:100%;background:transparent;--poster-color:transparent;";

      mv.addEventListener("load", () => {
        modelHost.style.transition = "opacity 0.8s ease";
        modelHost.style.opacity = "1";
        if (plateFallback) {
          plateFallback.style.transition = "opacity 0.6s ease";
          plateFallback.style.opacity = "0";
        }
        if (!userInteracted && !REDUCED) dragHint.style.opacity = "1";
      });
      mv.addEventListener("camera-change", (e) => {
        if (e.detail?.source === "user-interaction") {
          userInteracted = true;
          dragHint.style.opacity = "0";
        }
      });

      modelHost.appendChild(mv);
    }

    function selectDish(idx, scrollThumb = true) {
      activeIdx = (idx + AR_DISHES.length) % AR_DISHES.length;
      const dish = AR_DISHES[activeIdx];
      activeCam = "table";
      updateCamUI();

      // Update counter
      if (counterSpan) counterSpan.textContent = pad2(activeIdx + 1);

      // Update fallback plate image + subtle spring entrance
      if (plateImg) {
        plateImg.src = dish.photo;
        plateImg.alt = dish.name;
      }
      if (stageMotionItem && !REDUCED) {
        stageMotionItem.animate(
          [
            { opacity: 0, transform: "translateY(-32px) scale(0.94)" },
            { opacity: 1, transform: "translateY(0px) scale(1)" }
          ],
          { duration: 480, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
      }

      // Update info card (sign badge, price, title, description)
      if (cardBox) {
        const badge = cardBox.querySelector(".sign");
        if (badge) {
          badge.textContent = dish.signWord;
          badge.style.setProperty("--sign", dish.tone);
        }
        const priceEl = cardBox.querySelector(".text-gold-hi");
        if (priceEl) priceEl.textContent = dish.price;
        const h3 = cardBox.querySelector("h3");
        if (h3) h3.textContent = dish.name;
        const desc = cardBox.querySelector("p.text-cream\\/75, p:last-of-type");
        if (desc) desc.textContent = dish.description;
      }

      // Update pagination dots
      dotBtns.forEach((btn, i) => {
        const on = i === activeIdx;
        btn.setAttribute("aria-selected", String(on));
        const dot = btn.firstElementChild;
        if (dot) {
          dot.classList.toggle("w-8", on);
          dot.classList.toggle("bg-gold-hi", on);
          dot.classList.toggle("w-1.5", !on);
          dot.classList.toggle("bg-cream/30", !on);
        }
      });

      // Update thumbnails
      thumbBtns.forEach((btn, i) => {
        const on = i === activeIdx;
        btn.setAttribute("aria-current", String(on));
        const circleWrap = btn.children[0];
        const ring = circleWrap ? circleWrap.children[0] : null;
        const label = btn.children[1];
        if (circleWrap) {
          circleWrap.classList.toggle("-translate-y-2", on);
          circleWrap.classList.toggle("scale-105", on);
        }
        if (ring) {
          ring.classList.toggle("border-gold-hi", on);
          ring.classList.toggle("shadow-[0_0_30px_-4px_rgb(236_200_119/0.6)]", on);
          ring.classList.toggle("border-cream/15", !on);
        }
        if (label) {
          label.classList.toggle("text-cream", on);
          label.classList.toggle("text-cream/60", !on);
        }
      });

      if (scrollThumb && thumbList && thumbList.children[activeIdx]) {
        const item = thumbList.children[activeIdx];
        thumbList.scrollTo({
          left: item.offsetLeft - (thumbList.clientWidth - item.clientWidth) / 2,
          behavior: "smooth"
        });
      }

      if (modelMounted) mountModelForDish(dish);
    }

    // Wire camera radio buttons
    const camKeys = ["table", "above", "close"];
    camButtons.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        activeCam = camKeys[i];
        updateCamUI();
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => selectDish(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => selectDish(activeIdx + 1));
    dotBtns.forEach((btn, i) => btn.addEventListener("click", () => selectDish(i)));

    // Thumbnail drag-to-scroll + click
    let dragState = null;
    if (thumbList) {
      thumbList.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse") return;
        dragState = { x: e.clientX, left: thumbList.scrollLeft, moved: false };
        thumbList.classList.add("cursor-grabbing", "select-none");
        thumbList.classList.remove("cursor-grab");
      });
      thumbList.addEventListener("pointermove", (e) => {
        if (!dragState) return;
        const dx = e.clientX - dragState.x;
        if (Math.abs(dx) > 4) dragState.moved = true;
        thumbList.scrollLeft = dragState.left - dx;
      });
      const endDrag = () => {
        thumbList.classList.remove("cursor-grabbing", "select-none");
        thumbList.classList.add("cursor-grab");
        setTimeout(() => { dragState = null; }, 0);
      };
      thumbList.addEventListener("pointerup", endDrag);
      thumbList.addEventListener("pointerleave", endDrag);
    }
    thumbBtns.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        if (dragState?.moved) return;
        selectDish(i);
      });
    });

    // Keyboard & swipe on carousel
    if (carousel) {
      carousel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") selectDish(activeIdx + 1);
        else if (e.key === "ArrowLeft") selectDish(activeIdx - 1);
      });
    }
    if (stageArea) {
      let swipeStart = null;
      stageArea.addEventListener("pointerdown", (e) => {
        swipeStart = { x: e.clientX, y: e.clientY, t: performance.now() };
      }, true);
      stageArea.addEventListener("pointerup", (e) => {
        if (!swipeStart) return;
        const dx = e.clientX - swipeStart.x;
        const dy = e.clientY - swipeStart.y;
        const dt = performance.now() - swipeStart.t;
        swipeStart = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy) && dt < 450) {
          selectDish(activeIdx + (dx < 0 ? 1 : -1));
        }
      }, true);
    }

    // Lazy mount model-viewer when approaching #in-3d
    const io3d = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !modelMounted) {
          modelMounted = true;
          mountModelForDish(AR_DISHES[activeIdx]);
          io3d.disconnect();
        }
      },
      { rootMargin: "60% 0px" }
    );
    io3d.observe(section3d);
  }

  // ── 6. THE ROOM (#room) — Full Desktop Horizontal Walkthrough (>= 1024px) & Mobile Vertical Arch Layout ──
  const roomSection = document.getElementById("room");
  if (roomSection) {
    const ROOM_STOPS = [
      { src: "/images/room/terrace-planters.jpg", alt: "Mila's front terrace in daylight: long grey planters full of red, orange and pink flowers and a small conifer, black café chairs behind them, and the wave-tile fascia above.", place: "out", label: "Out front", line: "Flowers first. Follow the planters and you've found us.", size: 0.58, lift: -0.05 },
      { src: "/images/room/terrace-tables.jpg", alt: "Tables on Mila's terrace in the sun, lined with flower planters, the open café front and hanging lights behind.", place: "out", label: "The terrace", line: "Tables in the sun, flowers at your elbow and the street drifting by.", size: 0.5, lift: 0.08 },
      { src: "/images/room/terrace-through-doors.jpg", alt: "Looking out from inside Mila through wide-open bi-fold doors to the terrace, under a ceiling edge strung with a garland of flowers and two glowing lanterns.", place: "in", label: "Look back", line: "On warm days the doors fold away and the terrace and the room become one.", size: 0.6, lift: -0.04, glow: true },
      { src: "/images/room/room-wide.jpg", alt: "Mila's room from the counter: amber lanterns hanging from a flower-garland ceiling, marble floor, dark tables and green chairs by the windows.", place: "in", label: "Under the flowers", line: "Look up. The ceiling is strung with flowers and the lanterns hang low.", size: 0.5, lift: 0.07, glow: true },
      { src: "/images/room/counter-lanterns.jpg", alt: "The long dark counter at Mila with round trays and a till, brass lanterns overhead and a polished marble floor running to the windows.", place: "in", label: "The counter", line: "Marble underfoot, brass overhead. Come and say hello.", size: 0.56, lift: -0.06, glow: true },
      { src: "/images/room/back-bar-badge.jpg", alt: "Mila's back bar: the round Mila badge in its green and terracotta tile ring on a dark marble wall, above the coffee machine, grinder and shelves of cups.", place: "in", label: "The back bar", line: "The badge from over the door hangs here too, above the grinder.", size: 0.62, lift: 0.03 },
      { src: "/images/room/stone-counter.jpg", alt: "A stacked-slate counter with a lit glass cabinet, the Mila badge on the back wall and green boucle chairs in the foreground.", place: "in", label: "Stone and glass", line: "Stacked slate, a lit cabinet and something sweet behind the glass.", size: 0.48, lift: 0.09, glow: true },
      { src: "/images/room/table-back-bar.jpg", alt: "A dark marble table laid with napkins, surrounded by olive boucle chairs, facing Mila's lit back bar and badge.", place: "in", label: "Your table", line: "Marble tables and soft green chairs. Stay for one coffee, or three.", size: 0.56, lift: -0.05 },
      { src: "/images/room/arches-lanterns.jpg", alt: "Mila's arched alcoves: textured cream arches set into a sage wall, a brass lantern glowing overhead, and tables with olive boucle chairs.", place: "in", label: "The arches", line: "Our favourite corner: sage walls, cream arches and lantern light.", size: 0.66, lift: 0, glow: true }
    ];

    const PETAL_COLORS = [
      ["#ff8aa1", "#de4764"],
      ["#ff7a5c", "#e2553e"],
      ["#ffb35c", "#e97a1e"],
      ["#ffc0cc", "#f08aa0"],
      ["#f0404f", "#b81d2e"],
      ["#fff6ea", "#f2d6c4"]
    ];
    const DOOR_HALOS = [
      { x: 24.8, y: 8, s: 1 }, { x: 27.2, y: 13.2, s: 1 }, { x: 41.2, y: 13.6, s: 0.8 },
      { x: 55.1, y: 11.2, s: 1.4 }, { x: 50.9, y: 15.6, s: 0.8 }, { x: 78.7, y: 10.5, s: 0.8 },
      { x: 84.4, y: 12, s: 1.1 }, { x: 5.1, y: 15.6, s: 0.9 }, { x: 34.6, y: 15, s: 0.7 }
    ];
    const LEAF_COLS = ["#0c2819", "#133722", "#1b4a2e", "#0f301f"];
    const FLOWER_COLS = ["#c4622d", "#b8405a", "#d4543e", "#e0788c", "#e89a3c"];
    const r2 = (v) => Math.round(v * 100) / 100;
    const easeOut3 = (t) => 1 - Math.pow(1 - t, 3);

    const ROOM_KEYFRAMES_CSS = `
.rm-off .rm-a, .rm-off.rm-a { animation-play-state: paused !important; }
@keyframes rm-drift {
  0% { transform: translate3d(0, 0, 0); }
  22% { transform: translate3d(26vw, 9vh, 0); }
  48% { transform: translate3d(58vw, 5vh, 0); }
  74% { transform: translate3d(88vw, 17vh, 0); }
  100% { transform: translate3d(122vw, 13vh, 0); }
}
@keyframes rm-spin { from { transform: rotate(0deg) rotateX(0deg); } to { transform: rotate(360deg) rotateX(720deg); } }
@keyframes rm-flicker {
  0%, 100% { opacity: 1; } 7% { opacity: .84; } 11% { opacity: .98; } 29% { opacity: .78; } 34% { opacity: 1; }
  55% { opacity: .9; } 61% { opacity: .7; } 66% { opacity: .96; } 81% { opacity: .86; }
}
@keyframes rm-mote {
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  20% { opacity: 1; } 50% { transform: translate3d(1.6vw, -7vh, 0); } 80% { opacity: .75; }
  100% { transform: translate3d(-0.6vw, -15vh, 0); opacity: 0; }
}
@keyframes rm-beam { from { opacity: .45; } to { opacity: 1; } }
@keyframes rm-kb { from { transform: scale(1) translate3d(0, 0, 0); } to { transform: scale(1.05) translate3d(-1.6%, -1.2%, 0); } }
@keyframes rm-rays { from { opacity: .6; transform: rotate(-2deg); } to { opacity: 1; transform: rotate(2deg); } }
@keyframes room-cue { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }`;

    function buildSunRaysHtml(cls = "") {
      const beams = [
        { left: 2, w: 10, d: 6.5, delay: 0, o: 0.5 },
        { left: 18, w: 16, d: 8, delay: -2, o: 0.36 },
        { left: 40, w: 8, d: 5.5, delay: -4, o: 0.5 },
        { left: 55, w: 20, d: 9, delay: -1, o: 0.3 },
        { left: 80, w: 11, d: 7, delay: -3, o: 0.42 }
      ];
      return `<div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden ${cls}">
        <div class="absolute -left-[10%] -top-[40%] h-[150%] w-[120%] origin-top-left rotate-[22deg]">
          ${beams.map((b) => `<span class="rm-a absolute inset-y-0 block" style="left:${b.left}%;width:${b.w}%;background:linear-gradient(90deg,transparent,rgb(255 236 190 / ${b.o}) 50%,transparent);animation:rm-beam ${b.d}s ease-in-out ${b.delay}s infinite alternate"></span>`).join("")}
        </div>
      </div>`;
    }

    function buildPetalsHtml(count, seed) {
      const pr = mulberry(seed);
      let out = "";
      for (let i = 0; i < count; i++) {
        const dur = r2(13 + 12 * pr());
        const sz = r2(7 + 9 * pr());
        const top = r2(-12 + 78 * pr());
        const del = r2(-pr() * dur);
        const spin = r2(3 + 5 * pr());
        const sDel = r2(-6 * pr());
        const h = r2(sz * (0.62 + 0.25 * pr()));
        const c = PETAL_COLORS[i % PETAL_COLORS.length];
        const op = r2(0.7 + 0.3 * pr());
        out += `<span class="rm-a absolute left-[-8%] block" style="top:${top}%;animation:rm-drift ${dur}s ease-in-out ${del}s infinite"><span class="rm-a block" style="width:${sz}px;height:${h}px;opacity:${op};border-radius:0 100% 0 100%;background:radial-gradient(circle at 30% 30%, ${c[0]}, ${c[1]});animation:rm-spin ${spin}s linear ${sDel}s infinite"></span></span>`;
      }
      return `<div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">${out}</div>`;
    }

    function buildMotesHtml(count, seed) {
      const pr = mulberry(seed);
      let out = "";
      for (let i = 0; i < count; i++) {
        const dur = r2(7 + 8 * pr());
        const sz = r2(1.6 + 2.6 * pr());
        const left = r2(100 * pr());
        const top = r2(18 + 80 * pr());
        const del = r2(-pr() * dur);
        out += `<span class="rm-a absolute block rounded-full" style="left:${left}%;top:${top}%;width:${sz}px;height:${sz}px;background:#ffe2ad;box-shadow:0 0 ${r2(2.5 * sz)}px ${r2(0.8 * sz)}px rgb(255 186 100 / 0.55);animation:rm-mote ${dur}s ease-in-out ${del}s infinite"></span>`;
      }
      return `<div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">${out}</div>`;
    }

    function buildDoorConicHtml(ox = 59, oy = 30) {
      const pr = mulberry(11);
      const stops = [];
      let deg = 0;
      while (deg < 150) {
        const a = 4 + 9 * pr();
        const s = 2 + 5 * pr();
        const n = r2(0.16 + 0.28 * pr());
        stops.push(`transparent ${r2(deg + a)}deg`, `rgb(255 214 150 / ${n}) ${r2(deg + a + s / 2)}deg`, `transparent ${r2(deg + a + s)}deg`);
        deg += a + s;
      }
      const conic = `conic-gradient(from 105deg at ${ox}% ${oy}%, transparent 0deg, ${stops.join(", ")}, transparent 360deg)`;
      return `<div data-door-conic="1" aria-hidden="true" class="pointer-events-none absolute inset-0 will-change-[opacity]" style="opacity:0">
        <div class="absolute inset-0 mix-blend-screen" style="background:radial-gradient(ellipse 26% 34% at ${ox}% ${oy + 4}%, rgb(255 214 150 / 0.55), rgb(255 170 80 / 0.18) 55%, transparent)"></div>
        <div data-door-conic-scale="1" class="absolute inset-0 will-change-transform" style="transform-origin:${ox}% ${oy}%">
          <div class="rm-a absolute inset-0 mix-blend-screen" style="background:${conic};transform-origin:${ox}% ${oy}%;-webkit-mask-image:radial-gradient(ellipse 70% 80% at ${ox}% ${oy}%, black, transparent 78%);mask-image:radial-gradient(ellipse 70% 80% at ${ox}% ${oy}%, black, transparent 78%);animation:rm-rays 3.4s ease-in-out infinite alternate"></div>
        </div>
      </div>`;
    }

    function buildFoliageSvgHtml(kind, seed, styleObj, uid) {
      const pr = mulberry(seed);
      const leaves = [];
      const flowers = [];
      let stem = "";
      let vb = "0 0 100 300";
      const leafPath = (x, y, len, ang, wid) =>
        `<path d="M0 0Q${r2(wid)} ${r2(-0.45 * len)} 0 ${r2(-len)}Q${r2(-wid)} ${r2(-0.45 * len)} 0 0Z" transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(ang)})" fill="${LEAF_COLS[Math.floor(pr() * LEAF_COLS.length)]}"/>`;
      const flowerSvg = (x, y, rad, col) => {
        let petals = "";
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          petals += `<circle cx="${r2(x + Math.cos(a) * rad * 0.55)}" cy="${r2(y + Math.sin(a) * rad * 0.55)}" r="${r2(rad * 0.52)}" fill="${col}"/>`;
        }
        return `<g>${petals}<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(rad * 0.32)}" fill="#e7b04a"/></g>`;
      };

      if (kind === "vine") {
        const len = 200 + 90 * pr();
        const amp = 8 + 10 * pr();
        const pts = [];
        for (let y = 0; y <= len; y += 6) pts.push([50 + Math.sin(y / 38 + seed) * amp * (y / len + 0.3), y]);
        stem = "M" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join("L");
        pts.forEach(([x, y], idx) => {
          if (idx % 2 || y < 6) return;
          const dir = idx % 4 === 0 ? 1 : -1;
          const sc = 0.6 + (y / len) * 0.2 + 0.35 * pr();
          leaves.push(leafPath(x, y, 22 * sc, dir * (55 + 40 * pr()) + 180, 9 * sc));
          if (pr() < 0.2) flowers.push(flowerSvg(x + 8 * dir, y + 4, 5 + 3 * pr(), FLOWER_COLS[Math.floor(pr() * FLOWER_COLS.length)]));
        });
        const [ex, ey] = pts[pts.length - 1];
        for (let k = 0; k < 3; k++) flowers.push(flowerSvg(ex + (k - 1) * 8, ey + 4 + (k % 2) * 7, 6 + 2 * pr(), FLOWER_COLS[Math.floor(pr() * FLOWER_COLS.length)]));
      } else if (kind === "swag") {
        vb = "0 0 400 120";
        const sag = 60 + 30 * pr();
        const pts = [];
        for (let k = 0; k <= 50; k++) {
          const t = k / 50;
          pts.push([400 * t, 4 + 4 * sag * t * (1 - t)]);
        }
        stem = "M" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join("L");
        pts.forEach(([x, y], idx) => {
          const sc = 0.7 + 0.5 * pr();
          leaves.push(leafPath(x, y, 20 * sc, 90 + (pr() - 0.5) * 160, 8 * sc));
          if (idx % 3 === 1) flowers.push(flowerSvg(x + (pr() - 0.5) * 8, y + (pr() - 0.3) * 8, 6 + 3.5 * pr(), FLOWER_COLS[Math.floor(pr() * FLOWER_COLS.length)]));
        });
      } else {
        vb = "0 0 240 160";
        for (let k = 0; k < 9; k++) {
          leaves.push(leafPath(30 + 180 * pr(), 172, 60 + 90 * pr(), -60 + 120 * pr(), 14 + 12 * pr()));
        }
        if (pr() < 0.8) {
          const x = 60 + 120 * pr();
          stem = `M${r2(x)} 170Q${r2(x + 10)} 100 ${r2(x - 4)} 50`;
          flowers.push(flowerSvg(x - 4, 46, 9, FLOWER_COLS[Math.floor(pr() * FLOWER_COLS.length)]));
          flowers.push(flowerSvg(x + 8, 58, 7, FLOWER_COLS[Math.floor(pr() * FLOWER_COLS.length)]));
        }
      }
      const styleStr = Object.entries(styleObj)
        .map(([k, v]) => `${k}:${typeof v === "number" ? `${Math.round(v)}px` : v}`)
        .join(";");
      return `<svg aria-hidden="true" viewBox="${vb}" class="pointer-events-none absolute overflow-visible" style="${styleStr}">
        <defs><filter id="fg${uid}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${kind === "swag" ? 2.2 : 1.6}"/></filter></defs>
        <g filter="url(#fg${uid})">${stem ? `<path d="${stem}" stroke="#0f2c1c" stroke-width="${kind === "swag" ? 3 : 2.2}" fill="none"/>` : ""}${leaves.join("")}${flowers.join("")}</g>
      </svg>`;
    }

    function splitCaptionLines(text, max) {
      const wrap = (lim) => {
        const arr = [];
        let cur = "";
        for (const w of text.split(" ")) {
          if (cur && (cur + " " + w).length > lim) { arr.push(cur); cur = w; }
          else cur = cur ? cur + " " + w : w;
        }
        if (cur) arr.push(cur);
        return arr;
      };
      const base = wrap(max);
      for (let lim = Math.ceil(text.length / base.length); lim < max; lim++) {
        const candidate = wrap(lim);
        if (candidate.length <= base.length) return candidate;
      }
      return base;
    }

    const mobileMarkup = roomSection.innerHTML;
    let currentRoomMode = null;
    let desktopRoomState = null;

    function lanternSvgHtml(drop, size, seed) {
      const w = 56 * size;
      const h = 1.55 * w;
      const dur = (3.1 + (seed % 5) * 0.37).toFixed(2);
      const del = (-(0.73 * seed)).toFixed(2);
      return `<div aria-hidden="true" data-sway-lantern="1" class="pointer-events-none absolute top-0 left-[-2.5vw] flex origin-top flex-col items-center will-change-transform">
        <span class="block w-px bg-gold/60" style="height:${Math.round(drop)}px"></span>
        <span class="relative block" style="width:${w}px;height:${h}px">
          <span class="rm-a absolute left-1/2 top-[60%] block -translate-x-1/2 -translate-y-1/2 rounded-full" style="width:${5 * w}px;height:${5 * w}px;background:radial-gradient(closest-side, rgb(255 184 92 / 0.42), rgb(255 150 60 / 0.14) 55%, transparent);animation:rm-flicker ${dur}s linear ${del}s infinite"></span>
          <svg viewBox="0 0 56 87" class="relative block h-full w-full">
            <defs><radialGradient id="lc-${seed}" cx="50%" cy="58%" r="60%"><stop offset="0%" stop-color="#fff2c2"/><stop offset="45%" stop-color="#f5a640"/><stop offset="100%" stop-color="#8a4a14"/></radialGradient></defs>
            <rect x="24" y="0" width="8" height="5" rx="1" fill="#b98a43"/>
            <path d="M18 5h20l6 9H12z" fill="#c79a4b"/>
            <path d="M12 14h32l8 30-8 30H12L4 44z" fill="url(#lc-${seed})"/>
            <path d="M12 14 28 44 12 74M44 14 28 44 44 74M4 44h48M20 14l8 30-8 30M36 14l-8 30 8 30" stroke="#6b4518" stroke-width="1.3" fill="none" opacity="0.7"/>
            <path d="M12 74h32l-6 8H18z" fill="#c79a4b"/>
            <circle cx="28" cy="84" r="2.6" fill="#c79a4b"/>
          </svg>
        </span>
      </div>`;
    }

    function stopFigureHtml(stop, n) {
      const isIn = stop.place === "in";
      const stroke = isIn ? "var(--color-gold-hi)" : "var(--color-bottle)";
      const labelColor = isIn ? "text-gold-hi" : "text-bottle";
      const textColor = isIn ? "text-cream/85" : "text-ink/80";
      const kbDur = 16 + (n % 3) * 3;
      const kbDel = -(2.3 * n);
      const flDur = (3.3 + (n % 4) * 0.41).toFixed(2);
      const flDel = (-(0.9 * n)).toFixed(2);
      const lines = splitCaptionLines(stop.line, 30);

      return `<figure data-room-stop="${n}" class="relative mx-[3.5vw] flex shrink-0 flex-col" style="transform:translateY(${100 * stop.lift}svh)">
        <div class="relative aspect-[3/4]" style="height:${100 * stop.size}svh">
          <svg aria-hidden="true" viewBox="0 0 300 400" preserveAspectRatio="none" class="pointer-events-none absolute overflow-visible" style="inset:-10px;width:calc(100% + 20px);height:calc(100% + 20px)">
            <path d="M0 400V150A150 150 0 0 1 300 150V400Z" fill="none" stroke="${stroke}" stroke-opacity="${isIn ? 0.18 : 0.14}" stroke-width="1" vector-effect="non-scaling-stroke"/>
            <path data-arch-stroke="1" d="M150 400H0V150A150 150 0 0 1 150 0" fill="none" stroke="${stroke}" stroke-opacity="${isIn ? 0.75 : 0.45}" stroke-width="1.25" vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>
            <path data-arch-stroke="1" d="M150 400H300V150A150 150 0 0 0 150 0" fill="none" stroke="${stroke}" stroke-opacity="${isIn ? 0.75 : 0.45}" stroke-width="1.25" vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>
          </svg>
          ${stop.glow ? `<span aria-hidden="true" class="rm-a pointer-events-none absolute -top-[18%] left-1/2 h-[70%] w-[130%] -translate-x-1/2 rounded-full" style="background:radial-gradient(closest-side, rgb(255 180 90 / 0.3), transparent);animation:rm-flicker ${flDur}s linear ${flDel}s infinite"></span>` : ""}
          <div data-arch-clip="1" class="absolute inset-0 overflow-hidden rounded-t-[999px] ${isIn ? "bg-black/30" : "bg-bottle/10"}">
            <div data-arch-img="1" class="absolute inset-y-0 -left-[14%] -right-[14%] will-change-transform">
              <div class="rm-a absolute inset-0" style="animation:rm-kb ${kbDur}s ease-in-out ${kbDel}s infinite alternate">
                <img src="${stop.src}" alt="${stop.alt}" class="h-full w-full object-cover" loading="lazy"/>
              </div>
            </div>
            ${isIn ? `<span aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-[rgb(255_170_80/0.12)]"></span>` : ""}
            <span data-arch-sheen="1" aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-0 block w-1/2 will-change-transform mix-blend-screen" style="opacity:0;background:linear-gradient(100deg, transparent 20%, rgb(255 240 210 / 0.38) 50%, transparent 80%)"></span>
          </div>
        </div>
        <figcaption class="mt-7 w-[min(19rem,100%)]">
          <p class="text-[0.75rem] font-bold uppercase tracking-[0.26em] [font-stretch:120%] ${labelColor}">
            <span class="block overflow-clip pb-[0.22em] -mb-[0.22em]">
              <span data-cap-line="0.45" class="flex items-baseline gap-3">
                <span class="font-display text-[1.05rem] font-medium italic tracking-normal [font-stretch:100%] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]">${String(n).padStart(2, "0")}</span>
                ${stop.label}
              </span>
            </span>
          </p>
          <p class="mt-2 font-display text-[1.15rem] leading-snug [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_36] ${textColor}">
            ${lines.map((ln, li) => `<span class="block overflow-clip pb-[0.22em] -mb-[0.22em]"><span data-cap-line="${(0.54 + 0.09 * li).toFixed(2)}" class="block">${ln}</span></span>`).join("")}
          </p>
        </figcaption>
      </figure>`;
    }

    function buildDesktopRoom() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const outStops = ROOM_STOPS.filter((s) => s.place === "out");
      const inStops = ROOM_STOPS.filter((s) => s.place === "in");

      // Ambient lantern bokeh dots for inside
      const r = mulberry(17);
      let bokehHtml = "";
      for (let i = 0; i < 18; i++) {
        const left = Math.round(i * vw * 0.32 - vw * 0.25);
        const top = Math.round(-18 + 40 * r());
        const size = Math.round(48 + 30 * r());
        const o = (0.16 + 0.12 * r()).toFixed(2);
        const d = (4.5 + 3 * r()).toFixed(2);
        const delay = (-(5 * r())).toFixed(2);
        bokehHtml += `<span class="rm-a absolute block rounded-full" style="left:${left}px;top:${top}%;width:${size}svh;height:${size}svh;background:radial-gradient(closest-side, rgb(255 180 96 / ${o}), rgb(255 150 70 / ${(0.35 * Number(o)).toFixed(2)}) 50%, transparent);animation:rm-flicker ${d}s linear ${delay}s infinite"></span>`;
      }

      // Doorway 9 flickering lantern halos
      const doorHalosHtml = DOOR_HALOS.map((h, idx) => {
        const pr = mulberry(idx + 20);
        const dur = r2(2.8 + 2.4 * pr());
        const del = r2(-4 * pr());
        const sz = `${(9 * h.s).toFixed(1)}%`;
        return `<span aria-hidden="true" class="rm-a pointer-events-none absolute block -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen" style="left:${h.x}%;top:${h.y}%;width:${sz};height:${sz};background:radial-gradient(closest-side, rgb(255 214 140 / 0.75), rgb(255 160 70 / 0.23) 50%, transparent);animation:rm-flicker ${dur}s linear ${del}s infinite"></span>`;
      }).join("");

      const tileRing = heroSection ? heroSection.querySelector("svg")?.outerHTML || "" : "";

      roomSection.className = "relative bg-cream";
      roomSection.innerHTML = `
        <style>${ROOM_KEYFRAMES_CSS}</style>
        <div class="sticky top-0 h-svh overflow-clip">
          <div data-room-track="1" class="flex h-full w-max will-change-transform">
            <div data-room-out="1" class="relative flex h-full items-center bg-cream pl-[7vw]">
              <div aria-hidden="true" class="pointer-events-none absolute -left-[10vw] top-[-20svh] h-[80svh] w-[80svh] rounded-full" style="background:radial-gradient(closest-side, rgb(255 214 130 / 0.45), transparent)"></div>
              <div class="relative mr-[8vw] w-[min(40vw,620px)] shrink-0">
                <div>
                  <p class="mb-5 text-[0.75rem] font-bold uppercase tracking-[0.32em] text-bottle [font-stretch:120%]">The room · Pull up a chair</p>
                  <h2 class="font-display text-[clamp(2.9rem,6.2vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.025em] text-ink [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]">From the terrace to your <span class="foil italic">table.</span></h2>
                  <p class="mt-6 max-w-sm text-base leading-relaxed text-ink/70">A short walk through Mila, from the flowers out front to the lanterns inside.</p>
                </div>
                <p class="mt-10 flex items-center gap-4 text-[0.75rem] font-bold uppercase tracking-[0.24em] text-bottle/80 [font-stretch:120%]">
                  <span aria-hidden="true" class="relative block h-px w-16 overflow-hidden bg-bottle/20"><span class="absolute inset-y-0 left-0 w-1/2 animate-[room-cue_1.8s_cubic-bezier(0.83,0,0.17,1)_infinite] bg-bottle"></span></span>
                  Keep scrolling, we’ll walk you in
                </p>
              </div>
              ${outStops.map((s) => stopFigureHtml(s, ROOM_STOPS.indexOf(s) + 1)).join("")}
            </div>
            <div data-room-door="1" class="relative z-[2] h-full w-[100svh] shrink-0">
              <div data-door-glow="1" aria-hidden="true" class="pointer-events-none absolute -inset-x-[45%] bottom-0 h-[55%] will-change-[opacity]" style="background:radial-gradient(ellipse 50% 60% at 50% 100%, rgb(255 190 110 / 0.34), rgb(255 160 80 / 0.1) 55%, transparent)"></div>
              <div data-door-glow2="1" aria-hidden="true" class="pointer-events-none absolute -inset-y-[10%] -left-[30%] -right-[30%] will-change-[opacity]" style="background:radial-gradient(ellipse 45% 55% at 50% 40%, rgb(255 196 120 / 0.22), transparent 70%)"></div>
              <div class="absolute inset-0 overflow-hidden" style="background:#0e271e">
                <div data-door-img="1" class="absolute inset-0 will-change-transform">
                  <img src="/images/room/doorway.jpg" alt="Mila's glass doors open at dusk: a ramp between flower planters leads into the lantern-lit room." class="h-full w-full object-cover"/>
                </div>
                <div aria-hidden="true" class="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#0e271e]/90 via-[#0e271e]/40 to-transparent"></div>
                <div aria-hidden="true" class="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#0e271e]/85 to-transparent"></div>
                <div aria-hidden="true" class="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-gold-hi via-gold to-gold/40"></div>
                <div aria-hidden="true" class="absolute inset-y-0 right-0 w-[12%] bg-gradient-to-l from-[#0e271e] to-transparent"></div>
                <div data-door-fx="1" aria-hidden="true" class="pointer-events-none absolute inset-0 will-change-transform">${doorHalosHtml}${buildDoorConicHtml(59, 30)}</div>
                <p class="absolute inset-x-0 top-[12%] text-center font-display text-[clamp(2.6rem,6svh,4.6rem)] font-medium leading-none tracking-[-0.02em] text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]">Mind the step.</p>
                <p data-door-sub="1" class="absolute inset-x-0 bottom-[10%] mx-auto max-w-[46%] px-2 text-center font-display text-[clamp(1.1rem,1.6vw,1.4rem)] italic leading-snug text-cream/90 [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_36]">Come in, it's warmer under the lanterns.</p>
              </div>
            </div>
            <div class="relative flex h-full items-center pl-[4vw]" style="background:#0e271e">
              <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-clip">
                <div data-room-bokeh="1" class="absolute inset-y-0 left-0 w-full will-change-transform">${bokehHtml}</div>
              </div>
              <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-[40svh] bg-gradient-to-b from-black/30 to-transparent"></div>
              ${inStops
                .map(
                  (s, idx) => `<div class="relative flex h-full items-center">
                    ${idx % 2 === 0 ? lanternSvgHtml(vh * (0.1 + (idx % 3) * 0.05), 0.8, idx + 1) : ""}
                    ${stopFigureHtml(s, ROOM_STOPS.indexOf(s) + 1)}
                  </div>`
                )
                .join("")}
              <div class="relative flex h-full w-[76vw] shrink-0 items-center justify-center overflow-hidden">
                <div aria-hidden="true" data-end-ring="1" class="absolute inset-0 flex scale-[0.62] items-center justify-center">${tileRing}</div>
                <div aria-hidden="true" class="pointer-events-none absolute left-1/2 top-1/2 h-[90svh] w-[90svh] -translate-x-1/2 -translate-y-1/2 rounded-full" style="background:radial-gradient(closest-side, rgb(255 180 90 / 0.2), transparent)"></div>
                <div class="relative max-w-3xl px-8 text-center">
                  <p class="font-display text-[clamp(3.4rem,7.6vw,8rem)] font-medium leading-[0.9] tracking-[-0.03em] text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]">Pull up a <span class="foil italic">chair.</span></p>
                  <p class="mx-auto mt-6 max-w-sm text-base leading-relaxed text-cream/70">Stay until the lanterns come on.</p>
                  <a href="#hours" class="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-gold/60 px-6 text-[0.75rem] font-bold uppercase tracking-[0.24em] text-gold-hi transition-colors [font-stretch:120%] hover:bg-gold-hi hover:text-ink">When we're open <span aria-hidden="true">↓</span></a>
                </div>
              </div>
            </div>
          </div>
          <div data-out-atmo="1" aria-hidden="true" class="pointer-events-none absolute inset-0 z-[3] will-change-[opacity]">
            <div data-out-rays="1" class="absolute inset-0 will-change-[opacity]">${buildSunRaysHtml("opacity-80")}</div>
            ${buildPetalsHtml(26, 5)}
          </div>
          <div data-in-atmo="1" aria-hidden="true" class="pointer-events-none absolute inset-0 z-[3] will-change-[opacity]" style="opacity:0">
            ${buildMotesHtml(34, 9)}
          </div>
          <div data-fg-foliage="1" aria-hidden="true" class="pointer-events-none absolute left-0 top-0 z-[5] h-full will-change-transform"></div>
          <div class="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4 rounded-full bg-ink/85 px-5 py-2.5 text-[0.75rem] font-bold uppercase tracking-[0.24em] text-cream/80 [font-stretch:120%]">
            <span>Terrace</span>
            <span class="relative block h-px w-40 bg-cream/25">
              <span data-prog-bar="1" class="absolute inset-0 block origin-left bg-gold-hi/70 will-change-transform" style="transform:scaleX(0)"></span>
              <span data-prog-dot="1" class="absolute -left-1 -top-1 block h-2 w-2 rounded-full bg-gold-hi shadow-[0_0_10px_rgb(255_190_100)] will-change-transform"></span>
            </span>
            <span>Table</span>
          </div>
        </div>
      `;

      const track = roomSection.querySelector('[data-room-track="1"]');
      const outEl = roomSection.querySelector('[data-room-out="1"]');
      const bokeh = roomSection.querySelector('[data-room-bokeh="1"]');
      const doorEl = roomSection.querySelector('[data-room-door="1"]');
      const doorImg = roomSection.querySelector('[data-door-img="1"]');
      const doorFx = roomSection.querySelector('[data-door-fx="1"]');
      const doorGlow = roomSection.querySelector('[data-door-glow="1"]');
      const doorGlow2 = roomSection.querySelector('[data-door-glow2="1"]');
      const doorConic = roomSection.querySelector('[data-door-conic="1"]');
      const doorConicScale = roomSection.querySelector('[data-door-conic-scale="1"]');
      const doorSub = roomSection.querySelector('[data-door-sub="1"]');
      const outAtmo = roomSection.querySelector('[data-out-atmo="1"]');
      const outRays = roomSection.querySelector('[data-out-rays="1"]');
      const inAtmo = roomSection.querySelector('[data-in-atmo="1"]');
      const fgFoliage = roomSection.querySelector('[data-fg-foliage="1"]');
      const progBar = roomSection.querySelector('[data-prog-bar="1"]');
      const progDot = roomSection.querySelector('[data-prog-dot="1"]');
      const endRingSvg = roomSection.querySelector('[data-end-ring="1"] svg');
      const stops = Array.from(roomSection.querySelectorAll("[data-room-stop]")).map((fig) => ({
        fig,
        box: fig.firstElementChild,
        strokes: Array.from(fig.querySelectorAll("[data-arch-stroke]")),
        clip: fig.querySelector("[data-arch-clip]"),
        img: fig.querySelector("[data-arch-img]"),
        sheen: fig.querySelector("[data-arch-sheen]"),
        capLines: Array.from(fig.querySelectorAll("[data-cap-line]")).map((el) => ({ el, from: Number(el.dataset.capLine) }))
      }));

      roomSection.querySelectorAll("[data-sway-lantern]").forEach(registerLanternSway);

      const state = {
        track, outEl, bokeh, doorEl, doorImg, doorFx, doorGlow, doorGlow2, doorConic, doorConicScale, doorSub,
        outAtmo, outRays, inAtmo, fgFoliage, progBar, progDot, endRingSvg, stops,
        ov: 0, outW: 0, vw, vh, spots: [], doorSpot: { left: 0, width: 0 }
      };

      function measure() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const tw = track.scrollWidth;
        const ov = Math.max(0, tw - w);
        roomSection.style.height = `${ov + h}px`;
        state.vw = w;
        state.vh = h;
        state.ov = ov;
        state.outW = outEl ? outEl.offsetWidth : 0;

        // Build foreground parallax botanical foliage (1.4x speed)
        if (fgFoliage && ov > 0) {
          fgFoliage.style.width = `${Math.round(1.4 * ov + w)}px`;
          const pr = mulberry(42);
          const kinds = ["swag", "vine", "tip", "swag", "vine", "vine", "tip", "swag"];
          let lx = 0.8 * w;
          const limit = 1.4 * ov + 0.2 * w;
          let idx = 0;
          let fHtml = "";
          while (lx < limit && idx < 40) {
            const k = kinds[idx % kinds.length];
            const st =
              k === "swag"
                ? { left: lx, top: -0.03 * h, width: Math.round(w * (0.34 + 0.12 * pr())), height: "auto" }
                : k === "vine"
                ? { left: lx, top: -0.03 * h, height: Math.round(h * (0.36 + 0.16 * pr())), width: "auto" }
                : { left: lx, bottom: -0.06 * h, height: Math.round(h * (0.15 + 0.05 * pr())), width: "auto" };
            fHtml += buildFoliageSvgHtml(k, 7 * idx + 3, st, `d${idx}`);
            lx += Math.round(w * (0.26 + 0.2 * pr()));
            idx++;
          }
          fgFoliage.innerHTML = fHtml;
        }

        const prevT = track.style.transform;
        track.style.transform = "translate3d(0,0,0)";
        const tr = track.getBoundingClientRect();
        state.spots = stops.map((s) => {
          const r = s.box.getBoundingClientRect();
          return { left: r.left - tr.left, width: r.width };
        });
        if (doorEl) {
          const dr = doorEl.getBoundingClientRect();
          state.doorSpot = { left: dr.left - tr.left, width: dr.width };
        }
        track.style.transform = prevT;
      }
      measure();
      state.measure = measure;
      desktopRoomState = state;
      wireAnchorClicks(roomSection);
    }

    function syncRoomMode() {
      const wantDesktop = window.innerWidth >= 1024 && !REDUCED;
      const nextMode = wantDesktop ? "desktop" : "mobile";
      if (nextMode === currentRoomMode) {
        if (nextMode === "desktop" && desktopRoomState) desktopRoomState.measure();
        return;
      }
      currentRoomMode = nextMode;
      if (nextMode === "desktop") {
        buildDesktopRoom();
      } else {
        desktopRoomState = null;
        roomSection.className = "relative overflow-clip bg-cream";
        roomSection.style.height = "";
        roomSection.innerHTML = mobileMarkup;
        // Enable animations on mobile by removing SSR rm-off pause class
        roomSection.querySelectorAll(".rm-off").forEach((el) => el.classList.remove("rm-off"));
        wireAnchorClicks(roomSection);
      }
    }

    syncRoomMode();
    window.addEventListener("resize", syncRoomMode);

    rafCallbacks.push(() => {
      if (currentRoomMode === "desktop" && desktopRoomState) {
        const st = desktopRoomState;
        const rect = roomSection.getBoundingClientRect();
        const span = Math.max(1, roomSection.offsetHeight - window.innerHeight);
        const p = clamp(-rect.top / span, 0, 1);
        const inView = rect.top < window.innerHeight + 100 && rect.bottom > -100;
        roomSection.classList.toggle("rm-off", !inView);

        const scrolledX = p * st.ov;
        st.track.style.transform = `translate3d(${(-scrolledX).toFixed(1)}px, 0, 0)`;
        if (st.bokeh) st.bokeh.style.transform = `translate3d(${(scrolledX * 0.45).toFixed(1)}px, 0, 0)`;
        if (st.fgFoliage) st.fgFoliage.style.transform = `translate3d(${(-scrolledX * 1.4).toFixed(1)}px, 0, 0)`;
        if (st.progBar) st.progBar.style.transform = `scaleX(${p.toFixed(4)})`;
        if (st.progDot) st.progDot.style.transform = `translateX(${(160 * p).toFixed(1)}px)`;
        if (st.endRingSvg) st.endRingSvg.style.transform = `rotate(${(-30 + 60 * p).toFixed(1)}deg)`;

        // Outdoor petals/rays fade out at doorway; indoor golden motes fade in after doorway
        const bOp = clamp((st.outW - scrolledX) / (0.55 * st.vw), 0, 1);
        const vOp = clamp((st.outW - scrolledX - 0.45 * st.vw) / (0.45 * st.vw), 0, 1);
        const jOp = clamp((0.9 * st.vw - (st.outW + st.vh - scrolledX)) / (0.5 * st.vw), 0, 1);
        if (st.outAtmo) {
          st.outAtmo.style.opacity = bOp.toFixed(3);
          st.outAtmo.classList.toggle("rm-off", bOp <= 0.001);
        }
        if (st.outRays) st.outRays.style.opacity = vOp.toFixed(3);
        if (st.inAtmo) {
          st.inAtmo.style.opacity = jOp.toFixed(3);
          st.inAtmo.classList.toggle("rm-off", jOp <= 0.001);
        }

        // Animate each arched stop (clip, dual arch stroke, image parallax/scale, sheen wash, caption lines)
        for (let i = 0; i < st.stops.length; i++) {
          const s = st.stops[i];
          const sp = st.spots[i];
          if (!sp) continue;
          const screenX = sp.left - scrolledX;
          const u = cubicInOut(clamp((st.vw - screenX) / (0.62 * st.vw), 0, 1));
          const side = (1 - u) * 42;
          const top = (1 - u) * 26;
          const clip = `inset(${top.toFixed(2)}% ${side.toFixed(2)}% 0% ${side.toFixed(2)}% round 999px 999px 0 0)`;
          if (s.clip) {
            s.clip.style.clipPath = clip;
            s.clip.style.webkitClipPath = clip;
          }
          for (let k = 0; k < s.strokes.length; k++) {
            s.strokes[k].style.strokeDashoffset = (1 - u).toFixed(3);
          }
          if (s.img) {
            const imgX = -((screenX + sp.width / 2 - st.vw / 2) / st.vw) * sp.width * 0.16;
            const imgSc = 1.34 - 0.2 * u;
            s.img.style.transform = `translate3d(${imgX.toFixed(1)}px, 0, 0) scale(${imgSc.toFixed(4)})`;
          }
          if (s.sheen) {
            const sheenOn = u > 0.5 && u < 0.995;
            s.sheen.style.opacity = sheenOn ? "1" : "0";
            if (sheenOn) {
              const sx = -120 + 360 * clamp((u - 0.5) / 0.5, 0, 1);
              s.sheen.style.transform = `translateX(${sx.toFixed(1)}%)`;
            }
          }
          for (let k = 0; k < s.capLines.length; k++) {
            const cl = s.capLines[k];
            const ly = (1 - easeOut3(clamp((u - cl.from) / 0.3, 0, 1))) * 110;
            cl.el.style.transform = `translateY(${ly.toFixed(1)}%)`;
          }
        }

        // Doorway parallax, lantern halos, conical rays & caption
        if (st.doorSpot.width > 0) {
          const ds = st.doorSpot.left - scrolledX;
          const dh = clamp((st.vw - ds) / (st.vw + st.doorSpot.width), 0, 1);
          const dSc = lerp(1, 1.22, dh);
          const dSub = clamp((st.vw - ds) / (0.7 * st.vw), 0, 1);
          const dGlow = Math.pow(Math.sin(clamp((dh - 0.08) / 0.84, 0, 1) * Math.PI), 1.4);
          if (st.doorImg) st.doorImg.style.transform = `scale(${dSc.toFixed(4)})`;
          if (st.doorFx) st.doorFx.style.transform = `scale(${dSc.toFixed(4)})`;
          if (st.doorGlow) st.doorGlow.style.opacity = dGlow.toFixed(3);
          if (st.doorGlow2) st.doorGlow2.style.opacity = dGlow.toFixed(3);
          if (st.doorConic) st.doorConic.style.opacity = dGlow.toFixed(3);
          if (st.doorConicScale) st.doorConicScale.style.transform = `scale(${(0.75 + 0.35 * dGlow).toFixed(3)})`;
          if (st.doorSub) {
            st.doorSub.style.opacity = dSub.toFixed(3);
            st.doorSub.style.transform = `translateY(${((1 - dSub) * 40).toFixed(1)}px)`;
          }
        }
      } else if (currentRoomMode === "mobile" && !REDUCED) {
        // Full Mobile vertical arch reveals, parallax, stroke draw, doorway scale/glow & captions
        const vh = window.innerHeight;

        // 1. Mobile Doorway ("Mind the step.")
        const doorBox = roomSection.querySelector(".aspect-\\[4\\/5\\]")?.parentElement;
        if (doorBox) {
          const dr = doorBox.getBoundingClientRect();
          const dp = clamp((vh - dr.top) / (vh + dr.height), 0, 1);
          const dScale = lerp(1, 1.16, dp);
          const dGlow = Math.pow(Math.sin(clamp((dp - 0.05) / 0.8, 0, 1) * Math.PI), 1.2);
          const glowDiv = doorBox.firstElementChild;
          if (glowDiv && glowDiv.style.background?.includes("radial-gradient")) {
            glowDiv.style.opacity = dGlow.toFixed(3);
          }
          const archWrap = doorBox.querySelector(".aspect-\\[4\\/5\\]");
          if (archWrap) {
            const imgLayer = archWrap.children[0];
            const fxLayer = archWrap.children[2];
            if (imgLayer) imgLayer.style.transform = `scale(${dScale.toFixed(4)})`;
            if (fxLayer) {
              fxLayer.style.transform = `scale(${dScale.toFixed(4)})`;
              const conicWrap = fxLayer.lastElementChild;
              if (conicWrap) conicWrap.style.opacity = dGlow.toFixed(3);
            }
          }
        }

        // 2. All 9 Mobile Arched Cards
        const items = roomSection.querySelectorAll("ol > li");
        items.forEach((li) => {
          const r = li.getBoundingClientRect();
          const o = clamp((vh - r.top) / (vh * 0.5 + r.height * 0.5), 0, 1);
          const d = clamp((vh - r.top) / (vh + r.height), 0, 1);
          const a = cubicInOut(o);
          const side = (1 - a) * 40;
          const top = (1 - a) * 24;

          const clipEl = li.querySelector(".rounded-t-\\[999px\\]");
          if (clipEl) {
            const clip = `inset(${top.toFixed(2)}% ${side.toFixed(2)}% 0% ${side.toFixed(2)}% round 999px 999px 0 0)`;
            clipEl.style.clipPath = clip;
            clipEl.style.webkitClipPath = clip;
            const imgWrap = clipEl.firstElementChild;
            if (imgWrap) {
              const imgY = -((d - 0.5) * 14);
              const imgSc = 1.3 - 0.18 * o;
              imgWrap.style.transform = `translateY(${imgY.toFixed(2)}%) scale(${imgSc.toFixed(4)})`;
            }
            const sheen = clipEl.lastElementChild;
            if (sheen && sheen.tagName === "SPAN" && sheen.className.includes("mix-blend-screen")) {
              const on = o > 0.5 && o < 0.995;
              sheen.style.opacity = on ? "1" : "0";
              if (on) sheen.style.transform = `translateX(${(-120 + 360 * clamp((o - 0.5) / 0.5, 0, 1)).toFixed(1)}%)`;
            }
          }

          // Dual arch border stroke draw
          li.querySelectorAll("svg path[stroke-dasharray]").forEach((path) => {
            path.style.strokeDashoffset = (1 - o).toFixed(3);
          });

          // Caption line reveals
          const capProg = clamp(1.3 * o, 0, 1);
          const capSpans = li.querySelectorAll("span.overflow-clip > span");
          capSpans.forEach((sp, idx) => {
            const from = idx === 0 ? 0.45 : 0.54 + 0.09 * (idx - 1);
            const ly = (1 - easeOut3(clamp((capProg - from) / 0.3, 0, 1))) * 110;
            sp.style.transform = `translateY(${ly.toFixed(1)}%)`;
          });
        });
      }
    });
  }

  // ── 7. HOURS & FINDING US (#hours) ──
  const hoursSection = document.getElementById("hours");
  if (hoursSection) {
    const NS = "http://www.w3.org/2000/svg";
    const toDeg = (min) => ((min / 1440) * 360 + 180) % 360;
    const polar = (r, deg) => {
      const a = ((deg - 90) * Math.PI) / 180;
      return [+(r * Math.cos(a)).toFixed(3), +(r * Math.sin(a)).toFixed(3)];
    };
    const arcPath = (r, startDeg, sweepDeg) => {
      const s = clamp(sweepDeg, 0.5, 359.9);
      const [x1, y1] = polar(r, startDeg);
      const [x2, y2] = polar(r, startDeg + s);
      return `M ${x1} ${y1} A ${r} ${r} 0 ${s > 180 ? 1 : 0} 1 ${x2} ${y2}`;
    };

    const clockWrap = hoursSection.querySelector(".aspect-square.w-full");
    const outerRingSvg = clockWrap ? clockWrap.querySelectorAll("svg")[0] : null;
    const faceSvg = clockWrap ? clockWrap.querySelectorAll("svg")[1] : null;
    const centerCircle = clockWrap ? clockWrap.querySelector(".inset-\\[31\\%\\]") : null;
    const statusP = hoursSection.querySelector('p[aria-live="polite"]');
    const rowLis = Array.from(hoursSection.querySelectorAll('ul[aria-label="Opening hours"] > li'));
    const revealDivs = hoursSection.querySelectorAll('div[style*="translateY(22px)"]');
    const lineMasks = hoursSection.querySelectorAll(".line-mask > span");
    const starsWrap = hoursSection.querySelector('.will-change-transform[style*="translateY(-40px)"]');
    const starSpans = starsWrap ? Array.from(starsWrap.children) : [];
    const hangingLanterns = Array.from(hoursSection.querySelectorAll(".origin-top.will-change-transform"));

    // Create arc group inside faceSvg + clock hand overlay
    let arcGlowPath = null;
    let arcSharpPath = null;
    let handWrap = null;
    if (faceSvg) {
      const g = document.createElementNS(NS, "g");
      arcGlowPath = document.createElementNS(NS, "path");
      arcGlowPath.setAttribute("fill", "none");
      arcGlowPath.setAttribute("stroke", "var(--color-gold-hi)");
      arcGlowPath.setAttribute("stroke-opacity", "0.35");
      arcGlowPath.setAttribute("stroke-width", "14");
      arcGlowPath.setAttribute("stroke-linecap", "round");
      arcGlowPath.setAttribute("pathLength", "1");
      arcGlowPath.setAttribute("stroke-dasharray", "1");
      arcGlowPath.setAttribute("stroke-dashoffset", REDUCED ? "0" : "1");
      arcGlowPath.style.filter = "blur(4px)";

      arcSharpPath = document.createElementNS(NS, "path");
      arcSharpPath.setAttribute("fill", "none");
      arcSharpPath.setAttribute("stroke", "url(#dial-arc)");
      arcSharpPath.setAttribute("stroke-width", "7");
      arcSharpPath.setAttribute("stroke-linecap", "round");
      arcSharpPath.setAttribute("pathLength", "1");
      arcSharpPath.setAttribute("stroke-dasharray", "1");
      arcSharpPath.setAttribute("stroke-dashoffset", REDUCED ? "0" : "1");

      g.appendChild(arcGlowPath);
      g.appendChild(arcSharpPath);
      faceSvg.appendChild(g);
    }

    if (clockWrap && centerCircle) {
      handWrap = document.createElement("div");
      handWrap.setAttribute("aria-hidden", "true");
      handWrap.className = "absolute inset-0 will-change-transform";
      handWrap.style.opacity = REDUCED ? "1" : "0";
      handWrap.innerHTML = `<svg viewBox="-100 -100 200 200" class="h-full w-full overflow-visible">
        <line x1="0" y1="10" x2="0" y2="-78" stroke="#000" stroke-opacity="0.5" stroke-width="3.6" stroke-linecap="round" transform="translate(1.2 1.8)"/>
        <line x1="0" y1="10" x2="0" y2="-78" stroke="var(--color-gold-hi)" stroke-width="2.2" stroke-linecap="round"/>
        <circle cy="-78" r="3.4" fill="#fff4d6"/>
        <circle cy="-78" r="8" fill="var(--color-gold-hi)" opacity="0.25"/>
      </svg>`;
      clockWrap.insertBefore(handWrap, centerCircle);
    }

    let hoursLit = REDUCED;
    let currentHandAngle = 0;

    function updateHoursClock() {
      const m = getUkMoment();
      const angle = toDeg(m.minutes);
      currentHandAngle = angle;

      // Update opening arc
      if (arcGlowPath && arcSharpPath && m.arcs[0]) {
        const d = arcPath(60, toDeg(m.arcs[0].from), ((m.arcs[0].to - m.arcs[0].from) / 1440) * 360);
        arcGlowPath.setAttribute("d", d);
        arcSharpPath.setAttribute("d", d);
      }

      // Update center live clock
      if (centerCircle) {
        centerCircle.innerHTML = `
          <span class="font-display text-[clamp(1.9rem,6.4vw,3.6rem)] font-medium leading-none tabular-nums text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]">${m.timeStr}</span>
          <span class="mt-2 text-[12px] font-bold uppercase tracking-[0.26em] text-gold-hi [font-stretch:120%]">${m.dayLabel}</span>
        `;
      }

      // Update status bar
      if (statusP) {
        let title = "";
        let sub = "";
        let dotBg = "bg-gold-hi";
        if (m.status.kind === "open") {
          title = m.status.soon ? "Closing soon" : "Open now";
          sub = `until ${m.status.until}`;
          dotBg = m.status.soon ? "bg-coral" : "bg-[#7fd99a]";
        } else {
          title = "Closed";
          sub = `opens ${m.status.when} ${m.status.time}`;
          dotBg = "bg-coral";
        }
        statusP.innerHTML = `
          <span class="relative flex h-3 w-3">
            ${m.status.kind === "open" ? `<span class="absolute inset-0 animate-ping rounded-full opacity-60 ${dotBg}"></span>` : ""}
            <span class="relative h-3 w-3 rounded-full ${dotBg}"></span>
          </span>
          <span class="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-tight [font-variation-settings:'SOFT'_80,'WONK'_1]">${title}</span>
          <span class="text-[0.95rem] font-semibold uppercase tracking-[0.16em] text-cream/75 [font-stretch:115%]">${sub}</span>
        `;
      }

      // Highlight today's row
      rowLis.forEach((li, idx) => {
        const isToday = idx === m.index;
        li.classList.toggle("text-gold-hi", isToday);
        li.classList.toggle("text-cream/85", !isToday);
        const daySpan = li.children[0];
        if (daySpan) {
          const existingBadge = daySpan.querySelector("span");
          if (isToday && !existingBadge) {
            const b = document.createElement("span");
            b.className = "rounded-full border border-gold-hi/50 px-2 py-0.5 text-[12px] font-bold uppercase leading-none tracking-[0.18em]";
            b.textContent = "Today";
            daySpan.appendChild(b);
          } else if (!isToday && existingBadge) {
            existingBadge.remove();
          }
        }
        const barFill = li.children[1]?.firstElementChild;
        if (barFill) {
          barFill.classList.toggle("bg-gold-hi", isToday);
          barFill.classList.toggle("shadow-[0_0_10px_rgb(236_200_119/0.7)]", isToday);
          barFill.classList.toggle("bg-cream/45", !isToday);
        }
      });

      if (handWrap && hoursLit) {
        handWrap.style.transform = `rotate(${angle.toFixed(1)}deg)`;
      }
    }

    updateHoursClock();
    setInterval(updateHoursClock, 20000);

    // Twinkling stars & swaying lanterns (CSS animations matching original)
    if (!REDUCED) {
      const hrStyle = document.createElement("style");
      hrStyle.textContent = `
        @keyframes mila-star { 0%,100% { opacity: 0.15; } 50% { opacity: 0.9; } }
        @keyframes mila-lantern-sway { 0%,100% { transform: rotate(-2.5deg); } 50% { transform: rotate(2.5deg); } }
      `;
      document.head.appendChild(hrStyle);

      const prng = mulberry(7);
      starSpans.forEach((st) => {
        const d = (4 * prng()).toFixed(2);
        const t = (2.6 + 3 * prng()).toFixed(2);
        st.style.animation = `mila-star ${t}s ease-in-out ${d}s infinite`;
      });
      hangingLanterns.forEach((ln, idx) => {
        const del = [0, 0.8, 1.6][idx] || 0;
        ln.style.animation = `mila-lantern-sway ${5 + idx}s ease-in-out ${del}s infinite`;
      });
    }

    function triggerHoursReveal() {
      if (hoursLit) return;
      hoursLit = true;
      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      revealDivs.forEach((d, idx) => {
        const del = idx === 0 ? 0 : 1.0;
        d.style.transition = `opacity 0.9s ${ease} ${del}s, transform 0.9s ${ease} ${del}s`;
        d.style.opacity = "1";
        d.style.transform = "translateY(0px)";
      });
      lineMasks.forEach((lm, idx) => {
        const del = idx === 0 ? 0.05 : 0.13;
        lm.style.transition = `transform 1.1s ${ease} ${del}s`;
        lm.style.transform = "translateY(0%)";
      });
      if (statusP) {
        statusP.style.transition = `opacity 0.8s ${ease} 0.35s`;
        statusP.style.opacity = "1";
      }
      rowLis.forEach((li, idx) => {
        const del = 0.5 + 0.07 * idx;
        li.style.transition = `opacity 0.7s ${ease} ${del.toFixed(2)}s, transform 0.7s ${ease} ${del.toFixed(2)}s`;
        li.style.opacity = "1";
        li.style.transform = "translateX(0px)";
        const barFill = li.children[1]?.firstElementChild;
        if (barFill) {
          barFill.style.transition = `transform 0.9s ${ease} ${(0.6 + 0.07 * idx).toFixed(2)}s`;
          barFill.style.transform = "scaleX(1)";
        }
      });
      // Draw opening arc
      [arcGlowPath, arcSharpPath].forEach((p) => {
        if (!p) return;
        p.style.transition = `stroke-dashoffset 1.3s ${ease} 0.25s`;
        p.style.strokeDashoffset = "0";
      });
      // Sweep clock hand
      if (handWrap) {
        handWrap.style.transform = `rotate(${(currentHandAngle - 220).toFixed(1)}deg)`;
        handWrap.style.transition = `transform 1.5s cubic-bezier(0.22, 1.12, 0.36, 1) 0.5s, opacity 0.4s ease 0.5s`;
        requestAnimationFrame(() => {
          handWrap.style.opacity = "1";
          handWrap.style.transform = `rotate(${currentHandAngle.toFixed(1)}deg)`;
        });
      }
    }

    if (REDUCED) {
      revealDivs.forEach((d) => { d.style.opacity = "1"; d.style.transform = "none"; });
      lineMasks.forEach((lm) => { lm.style.transform = "none"; });
      if (statusP) statusP.style.opacity = "1";
      rowLis.forEach((li) => {
        li.style.opacity = "1";
        li.style.transform = "none";
        const bf = li.children[1]?.firstElementChild;
        if (bf) bf.style.transform = "scaleX(1)";
      });
      if (handWrap) handWrap.style.transform = `rotate(${currentHandAngle.toFixed(1)}deg)`;
    } else {
      const ioHours = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            triggerHoursReveal();
            ioHours.disconnect();
          }
        },
        { rootMargin: "0px 0px -25% 0px" }
      );
      ioHours.observe(hoursSection);
    }

    // Scroll-linked outer ring rotation (-30..30) & star parallax (-40..40)
    rafCallbacks.push(() => {
      if (REDUCED) return;
      const r = hoursSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      if (outerRingSvg) {
        outerRingSvg.style.transform = `rotate(${lerp(-30, 30, p).toFixed(2)}deg)`;
      }
      if (starsWrap) {
        starsWrap.style.transform = `translateY(${lerp(-40, 40, p).toFixed(1)}px)`;
      }
    });
  }

  // ── 8. FOOTER (Badge, 4 Signs, Glass Sheen, Marquee) ──
  const footer = document.querySelector("footer");
  if (footer) {
    const sheen = footer.querySelector('[style*="translateX(-60%)"]');
    const badgeWrap = footer.querySelector('[style*="scale(0.6)"]');
    const badgeSvg = badgeWrap ? badgeWrap.querySelector("svg") : null;
    const footerSigns = Array.from(footer.querySelectorAll('nav[aria-label="The four signs"] li'));

    // Continuous 90s badge tile ring rotation
    if (badgeSvg && !REDUCED) {
      const bStyle = document.createElement("style");
      bStyle.textContent = `@keyframes mila-badge-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
      document.head.appendChild(bStyle);
      badgeSvg.style.animation = "mila-badge-spin 90s linear infinite";
    }

    // Badge & 4 signs entrance on view
    function revealFooter() {
      if (badgeWrap) {
        badgeWrap.style.transition = "transform 1.1s cubic-bezier(0.22, 1.15, 0.36, 1), opacity 0.8s ease";
        badgeWrap.style.opacity = "1";
        badgeWrap.style.transform = "scale(1) rotate(0deg)";
      }
      footerSigns.forEach((li, idx) => {
        const del = 0.15 + idx * 0.09;
        li.style.transition = `transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${del.toFixed(2)}s, opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${del.toFixed(2)}s`;
        li.style.opacity = "1";
        li.style.transform = "perspective(700px) translateY(0px) rotateX(0deg)";
      });
    }
    if (REDUCED) {
      revealFooter();
    } else {
      const ioFoot = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            revealFooter();
            ioFoot.disconnect();
          }
        },
        { rootMargin: "0px 0px -8% 0px" }
      );
      ioFoot.observe(footer);
    }

    // Scroll-scrubbed glass sheen (-60% -> +60%)
    if (sheen && !REDUCED) {
      rafCallbacks.push(() => {
        const r = footer.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = clamp((vh - r.top) / Math.max(1, r.height), 0, 1);
        sheen.style.transform = `translateX(${(-60 + 120 * p).toFixed(2)}%)`;
      });
    }

    // Seamless 38s marquee
    const marqueeTrack = footer.querySelector(".flex.w-max");
    if (marqueeTrack && !REDUCED) {
      const mStyle = document.createElement("style");
      mStyle.textContent = `@keyframes mila-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`;
      document.head.appendChild(mStyle);
      marqueeTrack.style.animation = "mila-marquee 38s linear infinite";
    }
  }

  // ── 9. CUSTOM CURSOR (Desktop fine-pointer only) ──
  if (!REDUCED && window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
    document.documentElement.classList.add("has-cursor");
    const cursorRoot = document.createElement("div");
    cursorRoot.setAttribute("aria-hidden", "true");
    cursorRoot.className = "pointer-events-none fixed inset-0 z-[90]";
    cursorRoot.innerHTML = `
      <div class="absolute left-0 top-0 rounded-full border border-gold-hi/80 mix-blend-difference transition-[width,height,border-width] duration-300 ease-out-expo" style="width:30px;height:30px;border-width:1px;transform:translate3d(-100px,-100px,0) translate(-50%,-50%)">
        <span class="absolute inset-0 grid place-items-center text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold-hi [font-stretch:120%] transition-opacity duration-200" style="opacity:0">Look</span>
      </div>
      <div class="absolute left-0 top-0 size-1.5 rounded-full bg-gold-hi transition-transform duration-200" style="transform:translate3d(-100px,-100px,0) translate(-50%,-50%)"></div>
    `;
    document.body.appendChild(cursorRoot);

    const ringEl = cursorRoot.children[0];
    const lookLabel = ringEl.firstElementChild;
    const dotEl = cursorRoot.children[1];

    const dotX = new Spring(-100, { stiffness: 900, damping: 60, mass: 0.4 });
    const dotY = new Spring(-100, { stiffness: 900, damping: 60, mass: 0.4 });
    const ringX = new Spring(-100, { stiffness: 260, damping: 30, mass: 0.6 });
    const ringY = new Spring(-100, { stiffness: 260, damping: 30, mass: 0.6 });

    let mode = "rest";
    let pressed = false;

    function syncCursorStyle() {
      const sz = mode === "view" ? 88 : mode === "link" ? 54 : 30;
      ringEl.style.width = `${sz}px`;
      ringEl.style.height = `${sz}px`;
      ringEl.style.borderWidth = mode === "rest" ? "1px" : "1.5px";
      lookLabel.style.opacity = mode === "view" ? "1" : "0";
    }

    window.addEventListener("pointermove", (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      const t = e.target;
      const next = t?.closest?.("a, button, [role=button], summary, label")
        ? "link"
        : t?.closest?.("img, video, [data-cursor=view]")
        ? "view"
        : "rest";
      if (next !== mode) {
        mode = next;
        syncCursorStyle();
      }
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      dotX.set(-100); dotY.set(-100); ringX.set(-100); ringY.set(-100);
    });
    window.addEventListener("pointerdown", () => { pressed = true; });
    window.addEventListener("pointerup", () => { pressed = false; });

    rafCallbacks.push((dt) => {
      const rx = ringX.step(dt);
      const ry = ringY.step(dt);
      const dx = dotX.step(dt);
      const dy = dotY.step(dt);
      const rScale = pressed ? 0.85 : 1;
      const dScale = mode === "link" ? 0 : 1;
      ringEl.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%) scale(${rScale})`;
      dotEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${dScale})`;
    });
  }

  // ── 10. SMOOTH ANCHOR LINKS & PAGE IRIS TRANSITION ──
  function scrollToTarget(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: 0 });
    else el.scrollIntoView({ behavior: "smooth" });
  }

  function wireAnchorClicks(root = document) {
    root.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach((a) => {
      if (a.dataset.milaWired) return;
      a.dataset.milaWired = "1";
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href === "#") return;
        const id = href.startsWith("/#") ? href.slice(1) : href;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          scrollToTarget(target);
        }
      });
    });
  }
  wireAnchorClicks(document);

  // PageIris circular transition on cross-page navigation (/, /menu, /book)
  const pageIris = document.querySelector(".fixed.z-\\[80\\]");
  if (pageIris && !REDUCED) {
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target?.closest?.("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const curPath = window.location.pathname.replace(/\/$/, "");
      const nextPath = url.pathname.replace(/\/$/, "");
      if (nextPath === curPath) return;
      e.preventDefault();
      const cx = ((e.clientX / window.innerWidth) * 100).toFixed(1);
      const cy = ((e.clientY / window.innerHeight) * 100).toFixed(1);
      const span = pageIris.querySelector("span");
      pageIris.style.visibility = "visible";
      pageIris.style.transition = "none";
      pageIris.style.clipPath = `circle(0% at ${cx}% ${cy}%)`;
      requestAnimationFrame(() => {
        pageIris.style.transition = "clip-path 0.55s cubic-bezier(0.83, 0, 0.17, 1)";
        pageIris.style.clipPath = `circle(150% at ${cx}% ${cy}%)`;
        if (span) {
          span.style.transition = "opacity 0.45s ease 0.2s, transform 0.45s ease 0.2s";
          span.style.opacity = "1";
          span.style.transform = "scale(1)";
        }
      });
      setTimeout(() => { window.location.href = url.pathname + url.search + url.hash; }, 560);
    }, true);
  }
})();
