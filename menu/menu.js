(function () {
  "use strict";

  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const menuData = window.__MILA_MENU__;
  if (!menuData) return;

  // ── Lenis Smooth Scroll ──
  let lenis = null;
  if (!REDUCED && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
  }

  const rafCallbacks = [];
  let lastT = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastT) / 1000, 0.05) || 0.016;
    lastT = now;
    if (lenis) lenis.raf(now);
    for (let i = 0; i < rafCallbacks.length; i++) rafCallbacks[i](dt, now);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // ── Shared Header scroll state (scrollY > 24) ──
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
    function syncHeader() {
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
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  // ── Hero entrance, Dual-Ring 3D Plate Orbit, Stats Pill & TileRing scroll rotation ──
  const HERO_PLATES = [
    { name: "English Breakfast", photo: "/assets/images/dishes-uuid/86047c96-a4ed-4967-9a5d-afe1c42a4682.png" },
    { name: "Tunacado Sandwich", photo: "/assets/images/dishes-uuid/521bba4b-ba46-42d3-8b7c-e0a4ae6a731f.png" },
    { name: "Latte", photo: "/assets/images/dishes-uuid/3c739c03-5fa5-405e-9038-5b434b0b6568.png" },
    { name: "Classic French Toast", photo: "/assets/images/dishes-uuid/560db71a-c29f-4256-af16-84e2d348cb1f.png" },
    { name: "Turkish Breakfast", photo: "/assets/images/dishes-uuid/8bc50fb0-0cc8-4e6d-9b3b-b13d9c368099.png" },
    { name: "Chapati Wrap [V]", photo: "/assets/images/dishes-uuid/39d5b551-d669-48ba-9e74-734c49e11fbf.png" },
    { name: "Americano (W/B)", photo: "/assets/images/dishes-uuid/c3aeaf52-1387-4265-84e2-a48082f276b0.png" },
    { name: "Vegetarian English Breakfast [V]", photo: "/assets/images/dishes-uuid/36cb3856-f07e-42a1-808d-9ae39ebdc4de.png" },
    { name: "Tuna Sandwich", photo: "/assets/images/dishes-uuid/11bf62c3-e447-4d1b-808e-32e20757f9d3.png" },
    { name: "Mocha", photo: "/assets/images/dishes-uuid/60f46fff-41fc-437f-bf8d-b7d60c5a93aa.png" }
  ];

  const menuHero = document.querySelector("main > header");
  if (menuHero) {
    const lineSpans = menuHero.querySelectorAll("h1 > span > span");
    const eyebrow = menuHero.querySelector("p");
    const ringSvg = menuHero.querySelector("svg");
    const statsDl = menuHero.querySelector("dl");
    const titleBox = menuHero.querySelector("h1")?.parentElement;
    const platesHost = menuHero.querySelector(".pointer-events-none.absolute.inset-0 > .absolute.left-0.top-0")?.parentElement;

    // 1. Reveal heading, eyebrow, and stats pill (177 DISHES & DRINKS · 25 SECTIONS · 54 PHOTOGRAPHED)
    if (REDUCED) {
      lineSpans.forEach((s) => { s.style.transform = "translateY(0%)"; });
      if (eyebrow) { eyebrow.style.opacity = "1"; eyebrow.style.transform = "none"; }
      if (statsDl) { statsDl.style.opacity = "1"; statsDl.style.transform = "none"; }
    } else {
      lineSpans.forEach((s, i) => {
        s.style.transition = `transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${(0.08 + i * 0.1).toFixed(2)}s`;
      });
      if (eyebrow) {
        eyebrow.style.transition = "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s";
      }
      if (statsDl) {
        statsDl.style.transition = "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.55s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.55s";
      }
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          lineSpans.forEach((s) => { s.style.transform = "translateY(0%)"; });
          if (eyebrow) { eyebrow.style.opacity = "1"; eyebrow.style.transform = "translateY(0px)"; }
          if (statsDl) { statsDl.style.opacity = "1"; statsDl.style.transform = "translateY(0px)"; }
        });
      });

      // Animate counter numbers 0 -> target over 1.6s
      if (statsDl) {
        const countSpans = Array.from(statsDl.querySelectorAll("dd.font-display > span"));
        const targets = countSpans.map((sp) => Number(sp.textContent) || 0);
        const t0 = performance.now();
        const stepCounters = (now) => {
          const prog = clamp((now - t0) / 1600, 0, 1);
          const eased = 1 - Math.pow(1 - prog, 3);
          countSpans.forEach((sp, i) => { sp.textContent = String(Math.round(targets[i] * eased)); });
          if (prog < 1) requestAnimationFrame(stepCounters);
        };
        requestAnimationFrame(stepCounters);
      }
    }

    // 2. Dual-Ring 3D Orbiting Dish Plates (exact math from 1e2l9be9xwvd5.js)
    if (platesHost && titleBox) {
      let plateNodes = [];
      let spinNodes = [];
      let dimNodes = [];
      let zCache = [];
      let isWide = null;
      let geom = { w: 1440, h: 740, cx: 720, cy: 370, plate: 188 };
      const ptr = { x: 0, y: 0, sx: 0, sy: 0 };

      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
      window.addEventListener("pointermove", (e) => {
        if (!finePointer.matches || REDUCED) return;
        ptr.x = (e.clientX / window.innerWidth) * 2 - 1;
        ptr.y = (e.clientY / window.innerHeight) * 2 - 1;
      }, { passive: true });

      function buildPlates() {
        const wide = window.innerWidth >= 768;
        if (wide === isWide) return;
        isWide = wide;
        const list = HERO_PLATES.slice(0, wide ? 10 : 6);
        platesHost.innerHTML = list
          .map(
            (pl) => `<div class="absolute left-0 top-0 size-[112px] opacity-0 will-change-transform sm:size-[150px] lg:size-[188px]">
              <span class="absolute inset-[6%] translate-y-[14%] rounded-full bg-black/80 blur-xl"></span>
              <span class="absolute -inset-[4px] rounded-full border border-gold/50 lg:-inset-[6px]"></span>
              <span data-plate-spin="1" class="absolute inset-0 overflow-hidden rounded-full shadow-[0_24px_50px_-18px_rgb(0_0_0/0.95)]">
                <span class="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#3a3432,#171514_70%)]">
                  <img alt="${escHtml(pl.name)}" src="${pl.photo}" class="h-full w-full object-cover"/>
                </span>
              </span>
              <span data-plate-dim="1" class="absolute inset-0 rounded-full bg-ink opacity-0"></span>
            </div>`
          )
          .join("");
        plateNodes = Array.from(platesHost.children);
        spinNodes = plateNodes.map((n) => n.querySelector("[data-plate-spin]"));
        dimNodes = plateNodes.map((n) => n.querySelector("[data-plate-dim]"));
        zCache = plateNodes.map(() => -1);
      }

      function measureHero() {
        buildPlates();
        const sr = menuHero.getBoundingClientRect();
        const tr = titleBox.getBoundingClientRect();
        const firstPlate = plateNodes[0];
        const scrollP = clamp(-sr.top / Math.max(1, sr.height), 0, 1);
        geom = {
          w: sr.width,
          h: sr.height,
          cx: sr.width / 2,
          cy: tr.top - sr.top + tr.height / 2 - (REDUCED ? 0 : 110 * scrollP),
          plate: firstPlate ? firstPlate.offsetWidth : 120
        };
      }

      measureHero();
      window.addEventListener("resize", measureHero);

      const startMs = performance.now();
      const round2 = (v) => Math.round(v * 100) / 100;
      const easeOutCubic = (v) => 1 - Math.pow(1 - v, 3);

      function updateOrbit(sec) {
        const sr = menuHero.getBoundingClientRect();
        const scrollP = REDUCED ? 0 : clamp(-sr.top / Math.max(1, sr.height), 0, 1);
        if (ringSvg && !REDUCED) {
          ringSvg.style.transform = `rotate(${(-20 + 60 * scrollP).toFixed(2)}deg)`;
        }

        ptr.sx += (ptr.x - ptr.sx) * 0.05;
        ptr.sy += (ptr.y - ptr.sy) * 0.05;

        const rings = isWide
          ? [
              { rx: 0.43, ry: 0.35, speed: 0.07, scale: [0.5, 1.12] },
              { rx: 0.29, ry: 0.2, speed: -0.045, scale: [0.4, 0.74] }
            ]
          : [{ rx: 0.6, ry: 0.36, speed: 0.08, scale: [0.52, 1.02] }];

        const count = plateNodes.length;
        for (let a = 0; a < count; a++) {
          const el = plateNodes[a];
          if (!el) continue;
          const o = rings.length > 1 ? a % 2 : 0;
          const d = rings[o];
          const angle =
            ((rings.length > 1 ? Math.floor(a / 2) : a) /
              (rings.length > 1 ? Math.ceil((count - o) / 2) : count)) *
              Math.PI *
              2 +
            0.6 * o +
            sec * d.speed;
          const pulse = 1 + 0.05 * Math.sin(0.35 * sec + 1.7 * a);
          const f = REDUCED ? 1 : easeOutCubic(clamp((sec - 0.25 - 0.07 * a) / 1.6, 0, 1));
          const vx = geom.w * d.rx * pulse * (0.35 + 0.65 * f);
          const vy = geom.h * d.ry * pulse * (0.35 + 0.65 * f) * (1 - 0.35 * scrollP);
          const sinA = Math.sin(angle);
          const w = (sinA + 1) / 2;
          const sc = d.scale[0] + (d.scale[1] - d.scale[0]) * w;
          const depth = 0.4 + w;
          const x = geom.cx + Math.cos(angle) * vx + 46 * ptr.sx * depth - geom.plate / 2;
          const y = geom.cy + sinA * vy + 26 * ptr.sy * depth - 260 * scrollP * depth - geom.plate / 2 + 6 * Math.sin(0.6 * sec + a);

          el.style.transform = `translate3d(${round2(x)}px,${round2(y)}px,0) scale(${round2(sc)})`;
          el.style.opacity = String(round2(f));

          const z = isWide && o === 0 && w > 0.5 ? 30 : 10;
          if (zCache[a] !== z) {
            zCache[a] = z;
            el.style.zIndex = String(z);
          }
          if (spinNodes[a]) {
            spinNodes[a].style.transform = `rotate(${round2((a % 2 ? -1 : 1) * sec * 6 + 40 * a)}deg)`;
          }
          if (dimNodes[a]) {
            dimNodes[a].style.opacity = String(round2((1 - w) * 0.6 + 0.2 * (o === 1 ? 1 : 0)));
          }
        }
      }

      if (REDUCED) {
        updateOrbit(99);
      } else {
        rafCallbacks.push((_, now) => {
          updateOrbit((now - startMs) / 1000);
        });
      }
    }
  }

  // Bottom CTA ("Keep a table by the round window."): 6 floating plates + content reveal + sign flip-in
  const CTA_PLATES = [
    { name: "Americano (W/B)", photo: "/assets/images/dishes-uuid/c3aeaf52-1387-4265-84e2-a48082f276b0.png" },
    { name: "Vegetarian English Breakfast [V]", photo: "/assets/images/dishes-uuid/36cb3856-f07e-42a1-808d-9ae39ebdc4de.png" },
    { name: "Tuna Sandwich", photo: "/assets/images/dishes-uuid/11bf62c3-e447-4d1b-808e-32e20757f9d3.png" },
    { name: "Mocha", photo: "/assets/images/dishes-uuid/60f46fff-41fc-437f-bf8d-b7d60c5a93aa.png" },
    { name: "Mila Special Shakshouka", photo: "/assets/images/dishes-uuid/effbcc75-e988-404d-9c5b-093916a02e99.png" },
    { name: "Caesar Salad", photo: "/assets/images/dishes-uuid/a4cd2283-c7e4-4fc1-bdc6-4e94e63d00a6.png" }
  ];
  const CTA_POS_DESKTOP = [
    { x: 9, y: 24, s: 1, d: 0.95 },
    { x: 90, y: 20, s: 0.72, d: 0.55 },
    { x: 16, y: 82, s: 0.62, d: 0.4 },
    { x: 85, y: 78, s: 1.12, d: 1 },
    { x: 32, y: 9, s: 0.46, d: 0.2 },
    { x: 67, y: 92, s: 0.5, d: 0.25 }
  ];
  const CTA_POS_MOBILE = [
    { x: 6, y: 9, s: 0.95, d: 0.9 },
    { x: 95, y: 13, s: 0.7, d: 0.5 },
    { x: 7, y: 91, s: 0.7, d: 0.45 },
    { x: 93, y: 88, s: 1, d: 1 }
  ];

  const ctaSection = document.querySelector('section[aria-label="Book a table"]');
  if (ctaSection) {
    const ctaContent = ctaSection.querySelector(".relative.z-10");
    const ctaBtn = ctaSection.querySelector("a.sign");
    const ctaPlatesHost = ctaSection.querySelector(".pointer-events-none.absolute.inset-0");

    const showCta = () => {
      if (ctaContent) {
        ctaContent.style.transition = "opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)";
        ctaContent.style.opacity = "1";
        ctaContent.style.transform = "translateY(0px)";
      }
      if (ctaBtn) {
        ctaBtn.style.transition = "transform 0.9s cubic-bezier(0.22, 1.15, 0.36, 1) 0.35s, opacity 0.7s ease 0.35s";
        ctaBtn.style.opacity = "1";
        ctaBtn.style.transform = "perspective(600px) translateY(0px) rotateX(0deg)";
      }
    };
    if (REDUCED) showCta();
    else {
      const ioCta = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            showCta();
            ioCta.disconnect();
          }
        },
        { rootMargin: "0px 0px -15% 0px" }
      );
      ioCta.observe(ctaSection);
    }

    if (ctaPlatesHost) {
      let ctaWide = null;
      let ctaNodes = [];
      let ctaPos = [];

      function buildCtaPlates() {
        const wide = window.innerWidth >= 768;
        if (wide === ctaWide) return;
        ctaWide = wide;
        ctaPos = wide ? CTA_POS_DESKTOP : CTA_POS_MOBILE;
        const list = CTA_PLATES.slice(0, ctaPos.length);
        ctaPlatesHost.innerHTML = list
          .map(
            (pl, idx) => `<div class="absolute size-[104px] will-change-transform sm:size-[150px] lg:size-[180px]" style="left:${ctaPos[idx].x}%;top:${ctaPos[idx].y}%;transform:translate3d(-50%,-50%,0) scale(${ctaPos[idx].s}) rotate(${50 * idx}deg);opacity:${REDUCED ? (0.35 + 0.55 * ctaPos[idx].d).toFixed(2) : 0}">
              <span class="absolute inset-[6%] translate-y-[12%] rounded-full bg-black blur-xl"></span>
              <span class="absolute -inset-[5px] rounded-full border border-gold/40"></span>
              <span class="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#3a3432,#171514_70%)]">
                <img alt="${escHtml(pl.name)}" src="${pl.photo}" class="h-full w-full object-cover"/>
              </span>
            </div>`
          )
          .join("");
        ctaNodes = Array.from(ctaPlatesHost.children);
      }

      buildCtaPlates();
      window.addEventListener("resize", buildCtaPlates);

      if (!REDUCED) {
        const ctaStart = performance.now();
        const r2 = (v) => Math.round(v * 100) / 100;
        rafCallbacks.push((_, now) => {
          const rect = ctaSection.getBoundingClientRect();
          if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
          const sec = (now - ctaStart) / 1000;
          const centerDelta = rect.top + rect.height / 2 - window.innerHeight / 2;
          const fade = Math.min(1, sec / 1.4);
          for (let i = 0; i < ctaNodes.length; i++) {
            const node = ctaNodes[i];
            const pos = ctaPos[i];
            if (!node || !pos) continue;
            const dx = 12 * Math.cos(0.33 * sec + 1.1 * i) * pos.d;
            const dy = 16 * Math.sin(0.5 * sec + 1.3 * i) * pos.d - 0.22 * centerDelta * pos.d;
            const rot = 5 * sec * (i % 2 ? -1 : 1) + 50 * i;
            node.style.transform = `translate3d(-50%,-50%,0) translate3d(${r2(dx)}px,${r2(dy)}px,0) scale(${pos.s}) rotate(${r2(rot)}deg)`;
            node.style.opacity = String(r2(fade * (0.35 + 0.55 * pos.d)));
          }
        });
      }
    }
  }

  // ── Menu State, Normalization, Dietary Helpers ──
  const DIET_META = {
    vegetarian: { key: "vegetarian", label: "Vegetarian", short: "Vegetarian", dot: "#9fc187" },
    egg: { key: "egg", label: "Contains egg", short: "Egg", dot: "#f0cf6b" },
    "non-veg": { key: "non-veg", label: "Contains meat or fish", short: "Meat or fish", dot: "#e8826a" },
    "alcohol-free": { key: "alcohol-free", label: "Alcohol-free", short: "Alcohol-free", dot: "#9fb6d6" }
  };

  function getDiet(item) {
    const raw = (item.foodType || "").trim().toLowerCase().replace(/[\s_]+/g, "-");
    if (!raw) return null;
    if (raw === "veg" || raw === "vegetarian" || raw === "veggie") return DIET_META.vegetarian;
    if (raw === "egg" || raw === "eggetarian") return DIET_META.egg;
    if (raw === "non-veg" || raw === "nonveg" || raw === "non-vegetarian") return DIET_META["non-veg"];
    if (raw === "non-alcoholic" || raw === "nonalcoholic" || raw === "alcohol-free") return DIET_META["alcohol-free"];
    return null;
  }

  function normText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/ı/g, "i")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const root = document.querySelector(".house-menu-module__vALl1q__root");
  if (!root) return;

  const searchInput = root.querySelector(".house-menu-module__vALl1q__searchInput");
  const searchBox = root.querySelector(".house-menu-module__vALl1q__search");
  const tabList = root.querySelector(".house-menu-module__vALl1q__tabs");
  const tabBtns = tabList ? Array.from(tabList.querySelectorAll("button")) : [];
  const dietBox = root.querySelector(".house-menu-module__vALl1q__diet");
  const railNav = root.querySelector(".house-menu-module__vALl1q__railNav");
  const chipbar = root.querySelector(".house-menu-module__vALl1q__chipbar");
  const contentEl = root.querySelector(".house-menu-module__vALl1q__content");

  // Add clear search button
  let clearBtn = null;
  if (searchBox) {
    clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "house-menu-module__vALl1q__clear";
    clearBtn.setAttribute("aria-label", "Clear search");
    clearBtn.textContent = "×";
    clearBtn.style.display = "none";
    clearBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      state.query = "";
      render();
    });
    searchBox.appendChild(clearBtn);
  }

  const state = {
    tab: "food",
    query: "",
    diet: null, // "vegetarian" | "egg" | "non-veg" | null
    activeSectionId: null
  };

  // Detect initial hash (e.g. /menu#coffee -> switches to drinks tab)
  const initHash = window.location.hash.replace(/^#/, "");
  if (initHash) {
    const matchSec = menuData.sections.find((s) => s.id === initHash);
    if (matchSec && matchSec.tab) state.tab = matchSec.tab;
  }

  // Index all items by id for sheet lookup
  const itemById = new Map();
  const tileByItemId = new Map();
  menuData.sections.forEach((sec) => {
    (sec.items || []).forEach((it) => {
      itemById.set(it.id, it);
      tileByItemId.set(it.id, sec.tile || { tone: "var(--color-bottle)" });
    });
  });

  function renderTileFallback(tile) {
    const tone = tile?.tone || "var(--color-bottle)";
    return `<span aria-hidden="true" class="house-menu-module__vALl1q__tile" style="background:${tone};position:relative;overflow:hidden"><span style="position:absolute;inset:0;opacity:.22;background-image:conic-gradient(from 45deg, rgb(255 255 255 / 0.5) 0 25%, transparent 0 50%, rgb(0 0 0 / 0.3) 0 75%, transparent 0);background-size:24px 24px"></span><span style="position:relative;width:46%;aspect-ratio:1;border-radius:50%;border:2px solid rgb(248 239 221 / 0.85);box-shadow:inset 0 0 0 5px rgb(13 14 12 / 0.18)"></span></span>`;
  }

  function getItemPhoto(item, variant) {
    if (item.photo) return item.photo;
    if (item.placeholder) return variant === "row" ? item.placeholder.small || item.placeholder.src : item.placeholder.src || item.placeholder.small;
    return null;
  }

  function render() {
    if (clearBtn) clearBtn.style.display = state.query ? "" : "none";

    // Sync tabs UI (original CSS uses aria-pressed="true")
    tabBtns.forEach((btn) => {
      const isFood = btn.textContent.trim().startsWith("Food");
      const key = isFood ? "food" : "drinks";
      const on = state.tab === key;
      btn.setAttribute("aria-pressed", String(on));
    });

    // Compute sections for current tab (or all tabs if searching)
    const q = normText(state.query);
    const pool = q ? menuData.sections : menuData.sections.filter((s) => s.tab === state.tab);

    // Compute dietary counts for current pool (including extras, matching reference 49/14/32)
    const dietCounts = { vegetarian: 0, egg: 0, "non-veg": 0 };
    pool.forEach((sec) => {
      (sec.items || []).forEach((it) => {
        if (q && !normText(`${it.name} ${it.note || ""} ${sec.title}`).includes(q)) return;
        const d = getDiet(it);
        if (d && dietCounts[d.key] !== undefined) dietCounts[d.key]++;
      });
    });

    // Update dietary buttons (exact original markup: style="color:..." + class="...__count")
    if (dietBox) {
      const dietEntries = [
        { key: "vegetarian", label: "Veg", dot: "#9fc187" },
        { key: "egg", label: "Egg", dot: "#f0cf6b" },
        { key: "non-veg", label: "Non-veg", dot: "#e8826a" }
      ].filter((d) => dietCounts[d.key] > 0 || state.diet === d.key);

      if (dietEntries.length === 0) {
        dietBox.style.display = "none";
      } else {
        dietBox.style.display = "";
        dietBox.innerHTML = dietEntries
          .map(
            (d) =>
              `<button type="button" data-diet="${d.key}" aria-pressed="${state.diet === d.key}"><i class="house-menu-module__vALl1q__dot" style="color:${d.dot}" aria-hidden="true"></i>${d.label}<span class="house-menu-module__vALl1q__count">${dietCounts[d.key]}</span></button>`
          )
          .join("");
        dietBox.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            const k = b.dataset.diet;
            state.diet = state.diet === k ? null : k;
            render();
          });
        });
      }
    }

    // Filter dish sections & extras sections
    const dishSections = [];
    const extrasSections = [];
    pool.forEach((sec) => {
      const items = (sec.items || []).filter((it) => {
        if (q && !normText(`${it.name} ${it.note || ""} ${sec.title}`).includes(q)) return false;
        if (state.diet && sec.kind !== "extras") {
          const d = getDiet(it);
          if (!d || d.key !== state.diet) return false;
        }
        return true;
      });
      if (items.length === 0) return;
      if (sec.kind === "extras") {
        if (!state.diet) extrasSections.push({ ...sec, items });
      } else {
        dishSections.push({ ...sec, items });
      }
    });

    // Build nav entries for railNav & chipbar
    const navEntries = dishSections.map((s) => ({ id: s.id, title: s.title }));
    if (extrasSections.length > 0) navEntries.push({ id: "extras", title: "Extras" });
    if (!state.activeSectionId || !navEntries.some((n) => n.id === state.activeSectionId)) {
      state.activeSectionId = navEntries[0]?.id || null;
    }

    const navLinksHtml = navEntries
      .map(
        (n) =>
          `<button type="button" data-go="${escHtml(n.id)}" data-sec-link="${escHtml(n.id)}" class="${n.id === state.activeSectionId ? "house-menu-module__vALl1q__on" : ""}">${escHtml(n.title)}</button>`
      )
      .join("");
    if (railNav) railNav.innerHTML = navLinksHtml;
    if (chipbar) chipbar.innerHTML = navLinksHtml;

    // Wire smooth section jumps
    root.querySelectorAll("[data-sec-link]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.secLink;
        state.activeSectionId = id;
        root.querySelectorAll("[data-sec-link]").forEach((b) => {
          b.classList.toggle("house-menu-module__vALl1q__on", b.dataset.secLink === id);
        });
        const target = document.getElementById(id);
        if (target) {
          if (lenis) lenis.scrollTo(target, { offset: -76 });
          else target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Render main content sections
    if (!contentEl) return;
    if (dishSections.length === 0 && extrasSections.length === 0) {
      contentEl.innerHTML = `<div class="house-menu-module__vALl1q__empty"><p>Nothing matches “${escHtml(state.query)}”.</p><button type="button" class="house-menu-module__vALl1q__secondary" style="margin-top:1rem" data-reset-filters="1">Show everything</button></div>`;
      contentEl.querySelector("[data-reset-filters]")?.addEventListener("click", () => {
        state.query = "";
        state.diet = null;
        if (searchInput) searchInput.value = "";
        render();
      });
      return;
    }

    let html = "";
    dishSections.forEach((sec) => {
      const rowsHtml = sec.items
        .map((it) => {
          const diet = getDiet(it);
          const dotHtml =
            diet && diet.key !== "alcohol-free"
              ? `<i class="house-menu-module__vALl1q__dot" style="color:${diet.dot}" title="${escHtml(diet.label)}" aria-hidden="true"></i>`
              : "";
          const photo = getItemPhoto(it, "row");
          const mediaHtml = photo
            ? `<img alt="" loading="lazy" decoding="async" class="house-menu-module__vALl1q__photo" style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent" src="${escHtml(photo)}"/>`
            : renderTileFallback(sec.tile);
          const badge3d = it.model ? `<span class="house-menu-module__vALl1q__badge3d">3D</span>` : "";
          const soldHtml = it.available === false ? `<span class="house-menu-module__vALl1q__sold">Sold out</span>` : "";
          const priceStr = it.priceLabel || it.price || "";
          return `<button type="button" class="house-menu-module__vALl1q__row" data-dish-id="${escHtml(it.id)}"${it.available === false ? ' data-out="true"' : ""}>
            <span class="house-menu-module__vALl1q__rowText">
              <span class="house-menu-module__vALl1q__name">${dotHtml}<span>${escHtml(it.name)}</span>${soldHtml}</span>
              ${priceStr ? `<span class="house-menu-module__vALl1q__price">${escHtml(priceStr)}</span>` : ""}
              ${it.note ? `<span class="house-menu-module__vALl1q__note">${escHtml(it.note)}</span>` : ""}
            </span>
            <span class="house-menu-module__vALl1q__media"${photo ? ' data-photo=""' : ""}>${mediaHtml}${badge3d}</span>
          </button>`;
        })
        .join("");

      html += `<section id="${escHtml(sec.id)}" data-house-sec="${escHtml(sec.id)}" data-title="${escHtml(sec.title)}" class="house-menu-module__vALl1q__section" aria-labelledby="${escHtml(sec.id)}-h">
        <div class="house-menu-module__vALl1q__sectionHead">
          <h2 id="${escHtml(sec.id)}-h">${escHtml(sec.title)}</h2>
          <span class="house-menu-module__vALl1q__count">${sec.items.length}</span>
        </div>
        <div class="house-menu-module__vALl1q__rows">${rowsHtml}</div>
      </section>`;
    });

    if (extrasSections.length > 0) {
      const groupsHtml = extrasSections
        .map(
          (ex) => `<div id="${escHtml(ex.id)}" class="house-menu-module__vALl1q__extras">
            <h3>${escHtml(ex.title)}</h3>
            <ul>
              ${ex.items
                .map(
                  (it) =>
                    `<li class="${it.available === false ? "house-menu-module__vALl1q__sold" : ""}"><span>${escHtml(it.name)}</span><span class="house-menu-module__vALl1q__extrasPrice">${escHtml(it.priceLabel || it.price || "")}</span></li>`
                )
                .join("")}
            </ul>
          </div>`
        )
        .join("");

      html += `<section id="extras" data-house-sec="extras" data-title="Extras" class="house-menu-module__vALl1q__section" aria-labelledby="extras-h">
        <div class="house-menu-module__vALl1q__sectionHead">
          <h2 id="extras-h">Extras</h2>
        </div>
        ${groupsHtml}
      </section>`;
    }

    html += `<p class="house-menu-module__vALl1q__allergy">Allergies or intolerances? Please tell our team before you order.</p>`;

    contentEl.innerHTML = html;

    // Bind row clicks to open Dish Detail Sheet
    contentEl.querySelectorAll("[data-dish-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const it = itemById.get(btn.dataset.dishId);
        if (it) openDishSheet(it, tileByItemId.get(it.id));
      });
    });

    setupScrollSpy();
  }

  // ── Exact Scroll-Spy for railNav & mobile chipbar (with horizontal auto-centering) ──
  let spyRaf = 0;
  function updateActiveSectionFromScroll() {
    spyRaf = 0;
    const secs = Array.from(contentEl.querySelectorAll("[data-house-sec]"));
    if (!secs.length) return;
    const chipVisible = chipbar && getComputedStyle(chipbar).display !== "none";
    const threshold = (chipVisible ? chipbar.getBoundingClientRect().bottom : 96) + 24;
    let active = secs[0];
    for (let i = 0; i < secs.length; i++) {
      if (secs[i].getBoundingClientRect().top <= threshold) active = secs[i];
    }
    const id = active.dataset.houseSec || null;
    if (id && id !== state.activeSectionId) {
      state.activeSectionId = id;
      root.querySelectorAll("[data-sec-link]").forEach((b) => {
        b.classList.toggle("house-menu-module__vALl1q__on", b.dataset.secLink === id);
      });
      if (chipVisible) {
        const chipBtn = chipbar.querySelector(`[data-go="${id}"]`);
        if (chipBtn) {
          chipbar.scrollTo({
            left: chipBtn.offsetLeft - chipbar.clientWidth / 2 + chipBtn.clientWidth / 2,
            behavior: REDUCED ? "auto" : "smooth"
          });
        }
      }
    }
  }
  function onScrollSpy() {
    if (!spyRaf) spyRaf = requestAnimationFrame(updateActiveSectionFromScroll);
  }
  window.addEventListener("scroll", onScrollSpy, { passive: true });
  window.addEventListener("resize", onScrollSpy);

  function setupScrollSpy() {
    onScrollSpy();
  }

  // ── Dish Detail Sheet + 3D AR Modal ──
  let sheetScrim = null;
  let sheetEl = null;
  let arModal = null;

  function closeSheet() {
    if (sheetScrim) sheetScrim.classList.remove("house-menu-module__vALl1q__open");
    if (sheetEl) sheetEl.classList.remove("house-menu-module__vALl1q__open");
    const sc = sheetScrim;
    const sh = sheetEl;
    sheetScrim = null;
    sheetEl = null;
    const cleanup = () => {
      if (sc) sc.remove();
      if (sh) sh.remove();
      if (!arModal) document.documentElement.style.overflow = "";
    };
    if (REDUCED) cleanup();
    else setTimeout(cleanup, 260);
  }

  function closeArModal() {
    if (arModal) { arModal.remove(); arModal = null; }
    if (!sheetEl) document.documentElement.style.overflow = "";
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
            <p class="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-gold-hi">${escHtml(dish.section || "Mila in 3D")}</p>
            <h3 class="font-display text-2xl font-medium">${escHtml(dish.name)} <span class="ml-2 text-lg text-gold-hi">${escHtml(dish.priceLabel || dish.price || "")}</span></h3>
          </div>
          <button type="button" aria-label="Close 3D viewer" class="grid size-11 place-items-center rounded-full bg-white/10 text-xl text-cream hover:bg-gold-hi hover:text-ink transition-colors">×</button>
        </div>
        <div class="relative flex-1 bg-[radial-gradient(60%_60%_at_50%_45%,#2c231b,#0d0b09)]" data-lenis-prevent="true">
          <model-viewer
            src="${escHtml(dish.model.glb)}"
            alt="3D scan of ${escHtml(dish.name)}"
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
    modal.addEventListener("click", (e) => { if (e.target === modal) closeArModal(); });
    modal.querySelector("button").addEventListener("click", closeArModal);
    document.body.appendChild(modal);
    arModal = modal;
  }

  function openDishSheet(dish, tile) {
    if (sheetScrim) sheetScrim.remove();
    if (sheetEl) sheetEl.remove();
    sheetScrim = null;
    sheetEl = null;

    document.documentElement.style.overflow = "hidden";
    const diet = getDiet(dish);
    const photo = getItemPhoto(dish, "sheet");
    const typeParts = [diet && diet.key !== "alcohol-free" ? diet.label : null, ...(dish.tags || [])].filter(Boolean);
    const typeLabel = typeParts.join(" · ");
    const facts = [
      dish.dietary && dish.dietary.length ? `Dietary: ${dish.dietary.join(", ")}` : null,
      dish.allergens && dish.allergens.length ? `Allergens: ${dish.allergens.join(", ")}` : "Ask our team about allergens before you order."
    ].filter(Boolean);

    sheetScrim = document.createElement("div");
    sheetScrim.className = "tokens-module__CAgB4G__tokens house-menu-module__vALl1q__scrim";
    sheetScrim.setAttribute("aria-hidden", "true");
    sheetScrim.addEventListener("click", closeSheet);

    sheetEl = document.createElement("div");
    sheetEl.setAttribute("role", "dialog");
    sheetEl.setAttribute("aria-modal", "true");
    sheetEl.setAttribute("aria-labelledby", "house-dish-title");
    sheetEl.className = "tokens-module__CAgB4G__tokens house-menu-module__vALl1q__sheet";
    sheetEl.setAttribute("data-lenis-prevent", "true");
    sheetEl.innerHTML = `
      <div class="house-menu-module__vALl1q__sheetTop">
        <span class="house-menu-module__vALl1q__sheetMedia"${photo ? ' data-photo=""' : ""}>
          ${photo ? `<img src="${escHtml(photo)}" alt="${escHtml(dish.name)}" class="house-menu-module__vALl1q__photo" style="position:absolute;inset:0;width:100%;height:100%"/>` : renderTileFallback(tile)}
        </span>
        <button type="button" class="house-menu-module__vALl1q__close" aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
        </button>
      </div>
      <div class="house-menu-module__vALl1q__sheetBody">
        ${typeLabel ? `<span class="house-menu-module__vALl1q__sheetType">${diet && diet.key !== "alcohol-free" ? `<i class="house-menu-module__vALl1q__dot" style="color:${diet.dot}" role="img" aria-label="${escHtml(diet.label)}"></i>` : ""}${escHtml(typeLabel)}</span>` : ""}
        <h2 id="house-dish-title" class="house-menu-module__vALl1q__sheetName">${escHtml(dish.name)}</h2>
        <span class="house-menu-module__vALl1q__sheetPrice">${dish.available === false ? "Sold out today" : escHtml(dish.priceLabel || dish.price || "")}</span>
        ${dish.note ? `<p class="house-menu-module__vALl1q__sheetNote">${escHtml(dish.note)}</p>` : ""}
        ${facts.map((f) => `<p class="house-menu-module__vALl1q__sheetFacts">${escHtml(f)}</p>`).join("")}
        ${dish.model ? `<div class="house-menu-module__vALl1q__sheetActions"><button type="button" data-open-3d="1" class="group/ar inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-3.5 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-gold-hi shadow-[0_0.6rem_1.2rem_-0.6rem_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(236_200_119/0.45)] transition-[transform,box-shadow] duration-300 ease-out-expo [font-stretch:115%] hover:-translate-y-0.5"><svg viewBox="0 0 24 24" aria-hidden="true" class="size-4"><path d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 7.2 12 11.6l8-4.4M12 11.6v9.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>3D · View on your table</button></div>` : ""}
      </div>
    `;
    sheetEl.querySelector(".house-menu-module__vALl1q__close").addEventListener("click", closeSheet);
    sheetEl.querySelector("[data-open-3d]")?.addEventListener("click", () => openArModal(dish));

    document.body.appendChild(sheetScrim);
    document.body.appendChild(sheetEl);
    requestAnimationFrame(() => {
      if (sheetScrim) sheetScrim.classList.add("house-menu-module__vALl1q__open");
      if (sheetEl) sheetEl.classList.add("house-menu-module__vALl1q__open");
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (arModal) closeArModal();
      else if (sheetEl) closeSheet();
    }
  });

  // Wire tab buttons & search input
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isFood = btn.textContent.trim().startsWith("Food");
      state.tab = isFood ? "food" : "drinks";
      state.diet = null;
      state.activeSectionId = null;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      render();
    });
  }

  // Initial render (hydrates interactive listeners & honors hash tab)
  render();
  if (initHash) {
    setTimeout(() => {
      const el = document.getElementById(initHash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 250);
  }

  // ── Shared Footer animations (Badge, 4 Signs, Glass Sheen, Marquee) ──
  const footer = document.querySelector("footer");
  if (footer) {
    const sheen = footer.querySelector('[style*="translateX(-60%)"]');
    const badgeWrap = footer.querySelector('[style*="scale(0.6)"]');
    const badgeSvg = badgeWrap ? badgeWrap.querySelector("svg") : null;
    const footerSigns = Array.from(footer.querySelectorAll('nav[aria-label="The four signs"] li'));

    if (badgeSvg && !REDUCED) {
      const st = document.createElement("style");
      st.textContent = `@keyframes mila-badge-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } @keyframes mila-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`;
      document.head.appendChild(st);
      badgeSvg.style.animation = "mila-badge-spin 90s linear infinite";
    }
    const revealFooter = () => {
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
    };
    if (REDUCED) revealFooter();
    else {
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { revealFooter(); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
      io.observe(footer);
    }
    if (sheen && !REDUCED) {
      rafCallbacks.push(() => {
        const r = footer.getBoundingClientRect();
        const p = clamp((window.innerHeight - r.top) / Math.max(1, r.height), 0, 1);
        sheen.style.transform = `translateX(${(-60 + 120 * p).toFixed(2)}%)`;
      });
    }
    const marqueeTrack = footer.querySelector(".flex.w-max");
    if (marqueeTrack && !REDUCED) marqueeTrack.style.animation = "mila-marquee 38s linear infinite";
  }

  // ── Shared Custom Cursor (Desktop fine-pointer) ──
  if (!REDUCED && window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
    document.documentElement.classList.add("has-cursor");
    const rootCur = document.createElement("div");
    rootCur.setAttribute("aria-hidden", "true");
    rootCur.className = "pointer-events-none fixed inset-0 z-[90]";
    rootCur.innerHTML = `<div class="absolute left-0 top-0 rounded-full border border-gold-hi/80 mix-blend-difference transition-[width,height,border-width] duration-300 ease-out-expo" style="width:30px;height:30px;border-width:1px;transform:translate3d(-100px,-100px,0) translate(-50%,-50%)"><span class="absolute inset-0 grid place-items-center text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold-hi [font-stretch:120%] transition-opacity duration-200" style="opacity:0">Look</span></div><div class="absolute left-0 top-0 size-1.5 rounded-full bg-gold-hi" style="transform:translate3d(-100px,-100px,0) translate(-50%,-50%)"></div>`;
    document.body.appendChild(rootCur);
    const ring = rootCur.children[0];
    const lbl = ring.firstElementChild;
    const dot = rootCur.children[1];
    let tx = -100, ty = -100, rx = -100, ry = -100, mode = "rest", down = false;
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
      const t = e.target;
      const n = t?.closest?.("a, button, [role=button], summary, label") ? "link" : t?.closest?.("img, video, [data-cursor=view]") ? "view" : "rest";
      if (n !== mode) {
        mode = n;
        const sz = mode === "view" ? 88 : mode === "link" ? 54 : 30;
        ring.style.width = `${sz}px`; ring.style.height = `${sz}px`;
        ring.style.borderWidth = mode === "rest" ? "1px" : "1.5px";
        lbl.style.opacity = mode === "view" ? "1" : "0";
      }
    }, { passive: true });
    window.addEventListener("pointerdown", () => { down = true; });
    window.addEventListener("pointerup", () => { down = false; });
    rafCallbacks.push((dt) => {
      const k = Math.min(1, dt * 14);
      rx += (tx - rx) * k; ry += (ty - ry) * k;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0) translate(-50%,-50%) scale(${down ? 0.85 : 1})`;
      dot.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) translate(-50%,-50%) scale(${mode === "link" ? 0 : 1})`;
    });
  }

  // ── PageIris transition on cross-page links ──
  const iris = document.querySelector(".fixed.z-\\[80\\]");
  if (iris && !REDUCED) {
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target?.closest?.("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "")) return;
      e.preventDefault();
      const cx = ((e.clientX / window.innerWidth) * 100).toFixed(1);
      const cy = ((e.clientY / window.innerHeight) * 100).toFixed(1);
      const span = iris.querySelector("span");
      iris.style.visibility = "visible";
      iris.style.transition = "none";
      iris.style.clipPath = `circle(0% at ${cx}% ${cy}%)`;
      requestAnimationFrame(() => {
        iris.style.transition = "clip-path 0.55s cubic-bezier(0.83, 0, 0.17, 1)";
        iris.style.clipPath = `circle(150% at ${cx}% ${cy}%)`;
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
