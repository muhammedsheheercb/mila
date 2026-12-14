(function () {
  "use strict";

  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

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

  // ── Mila Opening Hours & Signs ──
  const SIGNS = [
    { key: "breakfast", word: "Breakfast", tone: "var(--color-rose)", moment: "First light", scene: "morning" },
    { key: "brunch", word: "Brunch", tone: "var(--color-teal)", moment: "Late morning", scene: "morning" },
    { key: "coffee", word: "Coffee", tone: "var(--color-coral)", moment: "Afternoon", scene: "afternoon" },
    { key: "dessert", word: "Dessert", tone: "var(--color-bottle)", moment: "Golden hour", scene: "dusk" }
  ];
  const WEEKDAYS_SUN = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const WEEKDAYS_MON = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
  const SWIFTT_BOOK_URL = "https://mila-cafe.swiftt.ai/book";

  // 12:00 - 22:00 daily (openMin=720, closeMin=1320)
  const HOURS = WEEKDAYS_MON.map((w) => ({ weekday: w, closed: false, openMin: 720, closeMin: 1320 }));

  function formatMin(min) {
    const m = min % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  }

  function partForMin(min) {
    const m = min % 1440;
    if (m < 660) return "breakfast";
    if (m < 840) return "brunch";
    if (m < 1020) return "coffee";
    return "dessert";
  }

  function getUkNow() {
    const now = new Date();
    const opts = { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false };
    let parts;
    try {
      parts = new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "Europe/London" }).formatToParts(now);
    } catch {
      parts = new Intl.DateTimeFormat("en-GB", opts).formatToParts(now);
    }
    const g = (t) => parts.find((p) => p.type === t)?.value || "00";
    return {
      date: `${g("year")}-${g("month")}-${g("day")}`,
      minutes: (Number(g("hour")) % 24) * 60 + Number(g("minute"))
    };
  }

  function addDays(isoDate, offset) {
    const [y, m, d] = isoDate.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d + offset)).toISOString().slice(0, 10);
  }

  function weekdayOf(isoDate) {
    const [y, m, d] = isoDate.split("-").map(Number);
    return WEEKDAYS_SUN[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  }

  function fmtDate(isoDate, opts) {
    return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(new Date(`${isoDate}T12:00:00Z`));
  }

  function buildDays(numDays = 21, leadMin = 30) {
    const now = getUkNow();
    return Array.from({ length: numDays }, (_, idx) => {
      const date = addDays(now.date, idx);
      const weekday = weekdayOf(date);
      const h = HOURS.find((x) => x.weekday === weekday);
      let slots = [];
      if (h && !h.closed) {
        const end = h.closeMin <= h.openMin ? h.closeMin + 1440 : h.closeMin;
        for (let m = 30 * Math.ceil(h.openMin / 30); m <= end - 60; m += 30) {
          slots.push({ time: formatMin(m), nextDay: m >= 1440, minutes: m, part: partForMin(m) });
        }
      }
      if (idx === 0) {
        slots = slots.filter((s) => s.minutes >= now.minutes + leadMin);
      }
      return { date, weekday, closed: !h || h.closed, slots };
    });
  }

  // ── Booking State ──
  const days = buildDays(21, 30);
  const firstOpenDay = days.find((d) => d.slots.length > 0) || days[0];
  const initialPart = firstOpenDay?.slots[0]?.part || "coffee";

  const state = {
    guests: 2,
    date: firstOpenDay ? firstOpenDay.date : null,
    part: initialPart,
    slot: null,
    errors: {},
    alertMsg: null
  };

  // ── Locate DOM containers ──
  const main = document.querySelector("main");
  if (!main) return;
  const aside = main.querySelector("aside");
  const form = main.querySelector("form");
  if (!aside || !form) return;

  // Left arch elements
  const archFrame = aside.querySelector(".rounded-t-\\[999px\\]");
  const captionWrap = archFrame ? archFrame.querySelector(".top-\\[16\\%\\]") : null;
  const summaryCard = aside.querySelector(".max-w-\\[29rem\\]");
  const summaryDot = summaryCard ? summaryCard.querySelector("span.size-2") : null;
  const summaryLine = summaryCard ? summaryCard.querySelector("p.mt-3") : null;

  // Form fieldsets (01, 02, 03, 04)
  const fieldsets = form.querySelectorAll("fieldset");
  const step01 = fieldsets[0];
  const step02 = fieldsets[1];
  const step03 = fieldsets[2];
  const wrap04 = fieldsets[3];
  const submitBtn = form.querySelector('button[type="submit"]');

  const hiddenGuests = form.querySelector('input[name="party_size"]');
  const hiddenDate = form.querySelector('input[name="date"]');
  const hiddenTime = form.querySelector('input[name="time"]');

  // Ensure an alert slot exists right before submitBtn
  const alertSlot = document.createElement("div");
  if (submitBtn) form.insertBefore(alertSlot, submitBtn);

  // Mobile sticky bottom bar
  const mobileBar = document.createElement("div");
  mobileBar.className = "fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-full bg-ink/95 py-2 pl-5 pr-2 text-cream shadow-[0_1rem_2rem_-0.6rem_rgb(0_0_0/0.6)] backdrop-blur transition-transform duration-500 ease-out-expo lg:hidden";
  mobileBar.innerHTML = `<p class="min-w-0 truncate text-[0.95rem]"></p><button type="button" class="min-h-11 shrink-0 rounded-full bg-gold-hi px-5 text-[0.85rem] font-bold uppercase tracking-[0.14em] text-ink [font-stretch:115%]">Continue</button>`;
  mobileBar.querySelector("button").addEventListener("click", () => {
    if (wrap04) {
      if (lenis) lenis.scrollTo(wrap04, { offset: -70 });
      else wrap04.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  main.appendChild(mobileBar);

  if (wrap04) {
    const ioBar = new IntersectionObserver(
      ([entry]) => {
        mobileBar.style.transform = entry.isIntersecting ? "translateY(140%)" : "translateY(0%)";
      },
      { rootMargin: "0px 0px -35% 0px" }
    );
    ioBar.observe(wrap04);
  }

  // ── Scene cross-wipe on Left Arch Card ──
  let currentScene = null;
  function syncArchScene() {
    const sign = SIGNS.find((s) => s.key === state.part) || SIGNS[2];
    const nextScene = sign.scene;

    if (captionWrap) {
      captionWrap.innerHTML = `<p class="text-[0.8rem] font-bold uppercase tracking-[0.34em] [font-stretch:120%] [text-shadow:0_1px_12px_rgb(0_0_0/0.6)]">${sign.word} · ${sign.moment}</p>`;
    }

    if (archFrame && nextScene !== currentScene) {
      const prevScene = currentScene;
      currentScene = nextScene;
      const src = `/images/scenes/${nextScene}-tall.jpg`;
      const alt = `Mila Café's shopfront, ${nextScene === "dusk" ? "lit up at dusk" : nextScene === "afternoon" ? "on a sunny afternoon" : "in the morning sun"}.`;

      if (!prevScene || REDUCED) {
        const img = archFrame.querySelector("img");
        if (img) {
          img.src = src;
          img.alt = alt;
        }
      } else {
        const layer = document.createElement("div");
        layer.className = "absolute inset-0";
        layer.style.clipPath = "circle(0% at 50% 100%)";
        layer.style.webkitClipPath = "circle(0% at 50% 100%)";
        layer.style.transition = "clip-path 1.1s cubic-bezier(0.65, 0, 0.35, 1)";
        layer.innerHTML = `<img src="${src}" alt="${alt}" class="h-full w-full object-cover object-[50%_40%]" style="transform:scale(1.08);transition:transform 6s ease-out"/>`;
        // Insert right after existing image layer (before gradient overlays)
        archFrame.insertBefore(layer, archFrame.children[1]);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            layer.style.clipPath = "circle(150% at 50% 100%)";
            layer.style.webkitClipPath = "circle(150% at 50% 100%)";
            const img = layer.querySelector("img");
            if (img) img.style.transform = "scale(1.02)";
          });
        });
        setTimeout(() => {
          const oldLayer = archFrame.children[0];
          if (oldLayer && oldLayer !== layer) oldLayer.remove();
        }, 1200);
      }
    }
  }

  // ── Render Helpers ──
  function getSummary() {
    const guestsStr = `${state.guests} ${state.guests === 1 ? "guest" : "guests"}`;
    const dayStr = state.date ? fmtDate(state.date, { weekday: "short", day: "numeric", month: "short" }) : null;
    const timeStr = state.slot ? `${state.slot.time}${state.slot.nextDay ? " +1" : ""}` : null;
    return { guests: guestsStr, day: dayStr, time: timeStr };
  }

  function renderSummary() {
    const sign = SIGNS.find((s) => s.key === state.part) || SIGNS[2];
    const sum = getSummary();
    if (summaryDot) summaryDot.style.background = sign.tone;
    if (summaryLine) {
      summaryLine.innerHTML = `
        <span class="text-ink">${sum.guests}</span>
        <span aria-hidden="true" class="mx-2 text-ink/30">·</span>
        <span class="${sum.day ? "text-ink" : "text-ink/35"}">${sum.day || "Day"}</span>
        <span aria-hidden="true" class="mx-2 text-ink/30">·</span>
        <span class="${sum.time ? "text-ink" : "text-ink/35"}">${sum.time || "Time"}</span>
      `;
    }
    const barP = mobileBar.querySelector("p");
    if (barP) {
      barP.innerHTML = `<span class="font-semibold">${sum.guests}</span> · ${sum.day || "Pick a day"} · ${sum.time || "Pick a time"}`;
    }
    if (hiddenGuests) hiddenGuests.value = String(state.guests);
    if (hiddenDate) hiddenDate.value = state.date || "";
    if (hiddenTime) hiddenTime.value = state.slot ? `${state.slot.time}${state.slot.nextDay ? "+1" : ""}` : "";

    if (submitBtn) {
      const ready = Boolean(state.date && state.slot);
      submitBtn.disabled = !ready;
      const subSpan = submitBtn.querySelector("span.text-cream\\/70");
      if (subSpan) {
        subSpan.textContent = ready ? `${sum.guests} · ${sum.day} · ${sum.time}` : "Choose a day and a time first";
      }
    }
  }

  // 01. Guests Step (exact verbatim layout & typography from ref_book.html)
  function renderStep01() {
    if (!step01) return;
    const body = step01.lastElementChild;
    if (!body) return;
    body.innerHTML = `
      <div>
        <div class="flex flex-wrap items-center gap-4">
          <button type="button" data-g-dec="1" aria-label="One fewer guest" ${state.guests <= 1 ? "disabled" : ""} class="grid size-12 place-items-center rounded-full border border-ink/20 text-xl transition-[transform,background-color,border-color,color] duration-300 hover:border-ink hover:bg-ink hover:text-cream active:scale-95 disabled:pointer-events-none disabled:opacity-30">−</button>
          <div class="relative w-20 overflow-hidden text-center [perspective:300px]">
            <span aria-live="polite" class="block font-display text-[3.4rem] font-medium leading-none [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]">${state.guests}</span>
          </div>
          <button type="button" data-g-inc="1" aria-label="One more guest" ${state.guests >= 12 ? "disabled" : ""} class="grid size-12 place-items-center rounded-full border border-ink/20 text-xl transition-[transform,background-color,border-color,color] duration-300 hover:border-ink hover:bg-ink hover:text-cream active:scale-95 disabled:pointer-events-none disabled:opacity-30">+</button>
          <div class="ml-2 flex gap-2">
            ${[2, 4, 6]
              .map(
                (n) =>
                  `<button type="button" data-g-set="${n}" aria-pressed="${state.guests === n}" class="min-h-11 min-w-11 rounded-full px-3 text-[0.9rem] font-semibold transition-colors ${state.guests === n ? "bg-ink text-cream" : "bg-ink/5 text-ink hover:bg-ink/10"}">${n}</button>`
              )
              .join("")}
          </div>
        </div>
        <p class="mt-3 text-[0.9rem] text-ink/65">${state.guests >= 12 ? "A bigger party? Book for 12 and tell us in the note." : "&nbsp;"}</p>
      </div>
    `;
    body.querySelector("[data-g-dec]")?.addEventListener("click", () => {
      if (state.guests > 1) { state.guests--; renderStep01(); renderSummary(); }
    });
    body.querySelector("[data-g-inc]")?.addEventListener("click", () => {
      if (state.guests < 12) { state.guests++; renderStep01(); renderSummary(); }
    });
    body.querySelectorAll("[data-g-set]").forEach((b) => {
      b.addEventListener("click", () => {
        state.guests = Number(b.dataset.gSet);
        renderStep01();
        renderSummary();
      });
    });
  }

  // 02. Calendar Step
  function renderStep02() {
    if (!step02) return;
    const body = step02.lastElementChild;
    if (!body) return;
    const leadPad = WEEKDAYS_MON.indexOf(days[0].weekday);
    const cells = [...Array.from({ length: leadPad }, () => null), ...days];
    const months = [...new Set(days.map((d) => fmtDate(d.date, { month: "long" })))].join(" – ");

    body.innerHTML = `
      <div class="rounded-3xl bg-cream/70 p-4 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)] sm:p-6">
        <p class="mb-4 font-display text-[1.15rem] [font-variation-settings:'SOFT'_80,'opsz'_36]">${months}</p>
        <div role="radiogroup" aria-label="Day" class="grid grid-cols-7 gap-1.5 sm:gap-2">
          ${DAY_LETTERS.map((l) => `<span aria-hidden="true" class="pb-1 text-center text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink/50">${l}</span>`).join("")}
          ${cells
            .map((day, idx) => {
              if (!day) return `<span></span>`;
              const selected = day.date === state.date;
              const open = day.slots.length > 0;
              const isToday = idx === leadPad;
              const aria = `${fmtDate(day.date, { weekday: "long", day: "numeric", month: "long" })}${open ? "" : ", closed"}`;
              return `<button type="button" role="radio" data-pick-date="${day.date}" aria-checked="${selected}" aria-label="${aria}" ${!open ? "disabled" : ""} class="relative grid aspect-square min-h-11 place-items-center rounded-full font-display text-[1.1rem] tabular-nums transition-colors duration-300 [font-variation-settings:'SOFT'_80,'opsz'_36] ${selected ? "text-cream" : open ? "text-ink hover:bg-ink/10" : "text-ink/25 line-through"}">
                ${selected ? `<span class="absolute inset-0 rounded-full bg-ink shadow-[0_0.7rem_1.2rem_-0.6rem_rgb(0_0_0/0.6)]"></span>` : ""}
                <span class="relative">${fmtDate(day.date, { day: "numeric" })}</span>
                ${isToday ? `<span aria-hidden="true" class="absolute bottom-1 size-1 rounded-full ${selected ? "bg-gold-hi" : "bg-coral"}"></span>` : ""}
              </button>`;
            })
            .join("")}
        </div>
        ${state.errors.date ? `<p role="alert" class="mt-2 px-1 text-[0.9rem] font-medium text-coral">${state.errors.date}</p>` : ""}
      </div>
    `;
    body.querySelectorAll("[data-pick-date]").forEach((b) => {
      b.addEventListener("click", () => {
        const picked = days.find((d) => d.date === b.dataset.pickDate);
        if (!picked) return;
        state.date = picked.date;
        state.slot = state.slot ? picked.slots.find((s) => s.time === state.slot.time && s.nextDay === state.slot.nextDay) || null : null;
        const availParts = new Set(picked.slots.map((s) => s.part));
        if (!availParts.has(state.part) && picked.slots.length) {
          state.part = picked.slots[0].part;
        }
        state.errors.date = null;
        renderStep02();
        renderStep03();
        syncArchScene();
        renderSummary();
      });
    });
  }

  // 03. Part of Day + Time Slots Step
  function renderStep03() {
    if (!step03) return;
    const body = step03.lastElementChild;
    if (!body) return;
    const activeDay = days.find((d) => d.date === state.date) || null;
    const availParts = new Set((activeDay?.slots || []).map((s) => s.part));
    const slots = (activeDay?.slots || []).filter((s) => s.part === state.part);
    const activeSign = SIGNS.find((s) => s.key === state.part) || SIGNS[2];

    const tabsHtml = `<div role="tablist" aria-label="Part of the day" class="mb-5 flex flex-wrap gap-2">
      ${SIGNS.map((s) => {
        const on = s.key === state.part;
        const ok = availParts.has(s.key);
        return `<button type="button" role="tab" data-pick-part="${s.key}" aria-selected="${on}" ${!ok ? "disabled" : ""} class="relative min-h-11 rounded-full px-4 text-[0.82rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300 [font-stretch:120%] disabled:cursor-not-allowed disabled:opacity-35 ${on ? "text-white" : "text-ink hover:bg-ink/5"}">
          ${on ? `<span class="absolute inset-0 rounded-full" style="background:${s.tone}"></span>` : ""}
          <span class="relative flex items-center gap-2">${!on ? `<span aria-hidden="true" class="size-2 rounded-full" style="background:${s.tone}"></span>` : ""}${s.word}</span>
        </button>`;
      }).join("")}
    </div>`;

    const slotsHtml = slots.length
      ? `<ul role="radiogroup" aria-label="Time" class="grid grid-cols-3 gap-2 sm:grid-cols-4">
          ${slots
            .map((sl) => {
              const on = state.slot && state.slot.time === sl.time && state.slot.nextDay === sl.nextDay;
              return `<li>
                <button type="button" role="radio" data-pick-slot="${sl.time}|${sl.nextDay ? 1 : 0}" aria-checked="${Boolean(on)}" class="relative min-h-12 w-full rounded-2xl border font-display text-[1.15rem] tabular-nums transition-[transform,border-color,color] duration-300 ease-out-expo [font-variation-settings:'SOFT'_80,'opsz'_36] ${on ? "-translate-y-0.5 border-ink text-cream" : "border-ink/15 bg-white/60 hover:-translate-y-0.5 hover:border-ink/50"}">
                  ${on ? `<span class="absolute inset-0 rounded-2xl bg-ink shadow-[0_0.8rem_1.3rem_-0.6rem_rgb(0_0_0/0.55)]"></span>` : ""}
                  <span class="relative">${sl.time}${sl.nextDay ? `<span class="ml-1 align-super text-[0.65rem]">+1</span>` : ""}</span>
                </button>
              </li>`;
            })
            .join("")}
        </ul>`
      : `<p class="rounded-2xl bg-ink/5 px-5 py-4 text-[1rem] text-ink/75">No ${activeSign.word.toLowerCase()} tables${state.date ? ` on ${fmtDate(state.date, { weekday: "long" })}` : ""}. Try another part of the day or another date.</p>`;

    body.innerHTML = `${tabsHtml}<div>${slotsHtml}${state.errors.time ? `<p role="alert" class="mt-2 px-1 text-[0.9rem] font-medium text-coral">${state.errors.time}</p>` : ""}</div>`;

    body.querySelectorAll("[data-pick-part]").forEach((b) => {
      b.addEventListener("click", () => {
        state.part = b.dataset.pickPart;
        if (state.slot && state.slot.part !== state.part) state.slot = null;
        renderStep03();
        syncArchScene();
        renderSummary();
      });
    });

    body.querySelectorAll("[data-pick-slot]").forEach((b) => {
      b.addEventListener("click", () => {
        const [time, nd] = b.dataset.pickSlot.split("|");
        const found = slots.find((s) => s.time === time && (s.nextDay ? "1" : "0") === nd);
        if (found) {
          state.slot = found;
          state.errors.time = null;
          renderStep03();
          renderSummary();
        }
      });
    });
  }

  // ── Form Validation & Honest Swiftt Integration Handling ──
  function renderErrors() {
    ["guest_name", "guest_phone", "guest_email"].forEach((id) => {
      const input = document.getElementById(id);
      if (!input) return;
      const box = input.closest("label")?.parentElement;
      if (!box) return;
      box.querySelectorAll("[data-field-err]").forEach((e) => e.remove());
      if (state.errors[id]) {
        const p = document.createElement("p");
        p.setAttribute("role", "alert");
        p.dataset.fieldErr = "1";
        p.className = "mt-2 px-1 text-[0.9rem] font-medium text-coral";
        p.textContent = state.errors[id];
        box.appendChild(p);
      }
    });

    if (state.alertMsg) {
      alertSlot.innerHTML = `<p role="alert" class="mb-6 rounded-2xl border border-coral/30 bg-coral/10 px-5 py-4 text-[0.98rem] text-ink">${state.alertMsg} <a href="${SWIFTT_BOOK_URL}" target="_blank" rel="noreferrer" class="font-semibold underline underline-offset-4">Or book on Mila's Swiftt page.</a></p>`;
    } else {
      alertSlot.innerHTML = "";
    }
  }

  form.setAttribute("novalidate", "");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errs = {};
    const nameVal = (document.getElementById("guest_name")?.value || "").trim();
    const phoneVal = (document.getElementById("guest_phone")?.value || "").trim();
    const emailVal = (document.getElementById("guest_email")?.value || "").trim();

    if (!state.date) errs.date = "Please choose a day.";
    if (!state.slot) errs.time = "Please choose a time.";
    if (!nameVal) errs.guest_name = "Please enter your name.";
    if (!phoneVal) errs.guest_phone = "Please enter a phone number.";
    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errs.guest_email = "Please enter a valid email address.";
    }

    state.errors = errs;
    if (Object.keys(errs).length > 0) {
      state.alertMsg = null;
      renderStep02();
      renderStep03();
      renderErrors();
      return;
    }

    // Do not falsely confirm a reservation without the live Swiftt server action backend
    state.alertMsg = "Live table requests are handled directly through Mila's Swiftt booking system (or call +44 161 300 0130).";
    renderErrors();
  });

  // Initial render
  renderStep01();
  renderStep02();
  renderStep03();
  syncArchScene();
  renderSummary();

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
      const n = t?.closest?.("a, button, [role=button], summary, label, input, textarea") ? "link" : t?.closest?.("img, video, [data-cursor=view]") ? "view" : "rest";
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
