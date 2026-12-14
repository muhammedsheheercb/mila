---
description: "Add or retrofit a scroll-scrubbed, pinned video hero in a block (the video's playhead follows scroll position, forward and back), copying the hardened pattern from the two production blocks"
argument-hint: "<category/name> [desktop video URL] [mobile video URL]"
---

# /scroll-scrub-video-hero

Add (or retrofit) a genuinely scroll-scrubbed, pinned video hero into a block: a `position: sticky` video whose own playhead tracks how far the user has scrolled through the pinned span — scroll forward and it plays forward, scroll back and it reverses — instead of an independent autoplaying loop that merely sits behind scrolling captions.

This is **not** a from-scratch design exercise. It is the exact pattern already shipped, and hardened against several real, reproduced bugs, in two production blocks. This command exists so that the next time this pattern is needed, it gets copied correctly and completely — including the parts that look optional but aren't — instead of being re-derived from a rough idea of "video that plays as you scroll" and re-discovering the same failure modes one at a time.

Treat every "Hard rule" below as load-bearing. Each one maps to a specific bug that was actually hit and fixed; skipping one doesn't just risk a style nit, it reintroduces a bug that already shipped once.

---

## Background — why this command exists (read this before the steps)

The pattern went through five distinct rounds of debugging before it was solid. Knowing the failure modes matters more than knowing the final code, because a future target block will differ from the references in some way, and you need to recognize which failure mode you're looking at rather than guessing:

1. **"The video doesn't move at all."** The first implementation drove the scrub off `observeScrollProgress` from `@foodo/blocks-runtime`. That function is a real, working export on the deployed backend runtime — but in _this_ repo's own local dev/workbench preview, `@foodo/blocks-runtime` resolves to a stub file (`src/lib/block-runtime-stubs.ts`) where `observeScrollProgress` is a hard-coded no-op that never calls its callback. Any block that depends on it for scroll-driven behavior will look completely static in local preview, no matter how correct the surrounding logic is. The fix was to stop depending on it for this pattern entirely, and compute progress from the pinned element's own `getBoundingClientRect()` via GSAP `ScrollTrigger` instead (which _is_ fully functional locally, because GSAP is loaded as a real external module, not proxied through the local stub).

2. **Progress-mapping mismatch.** Even once scroll signal was flowing, `observeScrollProgress`'s own definition of "progress" (0 when the block's bottom edge enters the viewport, 1 when its top edge leaves) does not match what a `position: sticky` pin needs (0 when the pin _engages_ — the section's top hits the viewport top — and 1 when it _disengages_ — the section's bottom hits the viewport top). Using the wrong mapping desyncs the video from the pin window: it can finish playing well before the pin releases, or barely start by the time it does. `ScrollTrigger`'s `start: 'top top'` / `end: 'bottom bottom'` against the pinned section itself is the mapping that actually matches the CSS.

3. **"It works, but scrolling fast makes it lag, and it only catches up about a second after I stop scrolling."** This is a seek backlog, not slowness. Writing `video.currentTime` on every single scroll tick — even throttled to a fixed interval like "every 120ms" — queues up seeks faster than the browser can resolve them once the user scrolls quickly: each new target doesn't cancel the one before it, it just adds to a backlog that has to fully drain before the video reflects where the user actually is. The fix is to gate on the real `seeked` event: at most one seek is ever in flight, and while one is pending, a fast scroll just keeps overwriting a single `pendingTime` value with the latest position, so the very next seek that fires is already the freshest one — no backlog to drain, ever.

4. **"I think the video's fine, but something is just blocking — it doesn't come back at all."** This is a stricter failure than #3: a genuine deadlock. If a requested seek target happens to already equal (or be a hair away from) the video's current time, some browsers silently skip firing `seeked` for it — it's a no-op seek from the decoder's point of view. The `seeked`-gated logic in #3, taken alone, has no way to recover from that: the `seeking` flag it uses gets set to `true` right before the write and is only ever cleared inside the `seeked` handler — so if that event never arrives, the flag is stuck `true` forever and every future scroll position just piles into `pendingTime`, never applied, permanently. The fix is a short safety-net `setTimeout` alongside the `seeked` listener: if nothing fires within a generous window, treat the seek as resolved anyway and let the latest pending position through.

5. **"`ritual-scroll-hero` is perfect, `sticky-video-scroll-hero` isn't — same code."** With #1–#4 fixed, one of the two reference blocks still performed worse than the other, on identical effect code. `ffprobe` on both hero clips found the actual difference: `ritual-scroll-hero`'s asset is H.264 **Constrained Baseline** profile; `sticky-video-scroll-hero`'s is H.264 **High** profile. Both are fully all-keyframe (every single frame reports `key_frame=1` — confirmed by inspecting all frames, not just the first few), so this isn't the long-GOP decode-chain problem from item 1 in the hard rules below — it's that High-profile's heavier entropy coding (CABAC) costs more CPU per individual seek than Baseline's, on any device. This is a property of the _asset_, not the code, and it cannot be fixed by editing `component.tsx` — what the code _can_ do is make sure it degrades gracefully instead of breaking outright, which is exactly what the deadlock-safety timeout from #4 guarantees regardless of how expensive each seek turns out to be.

Every numbered item above corresponds to one of the "Hard rules" at the end of this command. If you're asked to debug a scroll-scrub video block that predates this command and isn't behaving, check it against that list in order — it's very likely one of these five, in this order of likelihood.

---

## Reference implementations — read all eight files before writing anything

- `src/projects/universal/blocks/hero/ritual-scroll-hero/` — `component.tsx`, `schema.ts`, `panel.yaml`, `meta.yaml`
- `src/projects/universal/blocks/hero/sticky-video-scroll-hero/` — `component.tsx`, `schema.ts`, `panel.yaml`, `meta.yaml`

Read both, not just one — they pin different scroll spans (`ritual-scroll-hero`: a two-scene hero-then-ritual span with three independently-sticky layers; `sticky-video-scroll-hero`: a flat `scenes.length * 100vh` span with captions as siblings of the sticky video layer) and diffing them against each other is the fastest way to see which parts of the effect are truly fixed (copy verbatim) versus which parts depend on the target block's own layout (adapt).

If these files have evolved since this command was written, **the reference files win** — the code blocks below are a snapshot taken at one point in time, not the permanent source of truth. Diff what you're about to write against what's actually in those files before committing to it.

## Block rules

Everything outside the effect itself follows `docs/block-standards.md`:
the block lives at `src/projects/universal/blocks/<olivv-category>/<name>/`
(a scroll-scrubbed opener is `hero`), every colour and font around the video
(captions, scrims, logo, ticker) is `var(--token, <design value>)` with text
on the foreground paired with its surface (captions over video use a
`--overlay` scrim and `--text-inverse`), and `blocks:lint-tokens` must report
0 errors when you're done (Step 11). The scroll-span heights in `vh` are part
of the pinning pattern and stay as they are.

---

## Usage

```
/scroll-scrub-video-hero <category>/<name>                  # apply to an existing library block (universal:<category>/<name> also works)
/scroll-scrub-video-hero                                    # no arg — ask which block
```

The target block must already exist (`/scaffold-block` first if it doesn't), and must already have — or be getting, earlier in this same session — a pinned/sticky-scroll hero layout: an outer element whose height spans the _entire_ scroll distance the video should stay pinned for, with a `position: sticky` inner layer holding the video. This command adds the scrub _behavior_ and the `<video>` element; it does not invent the pin geometry or the caption layout for you. If the target block has no such layout yet, building it is a prerequisite step outside this command's scope — go build the static (non-scrubbing) pinned-video layout first, confirm it looks right, then come back and run this command to make it scroll-scrub.

---

## Step 1. Resolve the target block

Resolve `<category>/<name>` to `src/projects/universal/blocks/<category>/<name>/`, the same way the block checklist does. If no argument was given, ask: "Which block should get the scroll-scrubbed video? (e.g. `hero/ritual-scroll-hero`)"

Confirm `component.tsx`, `schema.ts`, `panel.yaml`, `meta.yaml` all exist for it. Read all four in full before continuing — you need to know what's already there (existing video handling to replace, existing `useReducedMotion` usage to reuse rather than duplicate, existing pin geometry to match against) before adding anything.

---

## Step 2. Ask for the video URLs

Before asking, figure out where the video is actually going to live. A "video URL" here always means a real, publicly-resolvable hosted URL — `videoSrc`/`videoSrcMobile` are plain `text` fields in `panel.yaml`, not asset-picker fields (`foodo-docs/block-build/04-component-tsx.md`'s `useAsset` → `useHost().Image` pipeline exists for images only — no block in this repo wires a video field through it). There are three ways to arrive at that URL, and only the first is the common case:

1. **Already hosted somewhere** — a CDN link the user pastes (e.g. `https://d39jh5z5qxktyi.cloudfront.net/...`), or a file already under this repo's own `public/assets/**`, referenced as `/assets/…` the same way poster images are (e.g. `public/assets/universal/hero/sticky-video-scroll-hero/poster.png`, served as `/assets/universal/...`). This is what Steps 2–3 below assume by default.
2. **A raw video file committed into this repo**, under `public/assets/universal/<category>/<name>/` and referenced as `/assets/universal/<category>/<name>/<file>.mp4`. This is precedented (about 25 `.mp4` files ship under `public/assets/`, e.g. `public/assets/universal/hero/sky-cafe-animation/video.mp4`) and it's the default for a file the user hands over: `blocks:push` hosts every `/assets/…` file per env (`blocks:upload-media`, recorded in `registry-mirror/<env>/media.json`) and rewrites the path in the payload. Backend media limits: mp4 / mov / webm, video ≤ 25 MB. Confirm a large binary is wanted in git before committing it.
3. **A raw/source video that needs ffmpeg work first** (wrong keyframe interval, too-heavy a codec profile, wrong crop/aspect for the pin geometry from Step 7, too large) — see "If the asset needs ffmpeg work" at the end of Step 3. Re-encode it, then commit the result as in path 2 (or, if the user prefers a CDN URL, upload it through the asset library at `/admin/registry/library` and use the URL they hand back).

Whichever path applies, what the `AskUserQuestion` below actually collects is the same: a URL or an `/assets/…` path. Path 1 already has one. Paths 2 and 3 need you to get one first — don't call `AskUserQuestion` until you actually have a real one in hand.

One `AskUserQuestion` call, two questions:

- **Desktop video URL** (required, free text). The primary hosted MP4 — this is what plays on every viewport unless a mobile URL is given below and the viewport is narrow.
- **Mobile video URL** (optional, free text — make it clearly skippable, e.g. an explicit "None — desktop only" option alongside "Other" for a real URL). A lighter/cropped variant swapped in via a `<source media="(max-width: 767px)">` — a plain HTML attribute the browser evaluates itself, not a JS `matchMedia` check — so there is no flash-of-wrong-video and no client-side re-fetch when the viewport crosses the breakpoint after load.

**If the mobile URL is left blank, `videoSrcMobile` is not a "falls back to desktop" default — it is skipped entirely, everywhere, for this run.** Do not write a `videoSrcMobile` field into `schema.ts` or `panel.yaml`, do not add the conditional `<source media="...">` markup, do not mention it in `meta.yaml` or a template, and do not add it to the component's prop destructuring. A field that always holds a duplicate of `videoSrc` is dead weight, not a real fallback — the target block just gets a single `videoSrc` source, exactly like a plain (non-responsive) video block, and Steps 4/6/8/10/13 below each have an explicit note on what to omit in that case. Only wire any of the mobile-specific pieces in when a real, distinct mobile URL was actually given.

Don't skip asking just because the target block might already have a `videoSrc`-shaped field — an existing field's _value_ might be a stale/placeholder asset; always confirm the actual URL(s) to wire in, even if the field name is reused as-is.

---

## Step 3. Verify and inspect the asset(s)

Never take a pasted URL on faith — confirm it actually resolves to a real, seekable video before writing it into three separate files (`schema.ts`, `panel.yaml`, and possibly a template or showcase page).

```bash
curl -sI "<desktopUrl>" | grep -iE "^HTTP|content-type|content-length|accept-ranges"
```

Confirm `HTTP/... 200`, `content-type: video/mp4` (or another browser-playable container/codec — flag anything else for a closer look), and `accept-ranges: bytes` (range requests are what let the browser buffer/seek efficiently; its absence isn't fatal but is worth noting). Repeat for the mobile URL if one was given. **Stop and tell the user** if either URL doesn't resolve cleanly — don't wire a schema default to a link that 404s or redirects somewhere unexpected.

If `ffprobe` is available (`which ffprobe` — it's part of the standard `ffmpeg` toolchain and is present in most dev containers; if it's missing, skip this half of the step and just note in your report that encoding characteristics weren't verified), download each asset into the session's scratchpad directory and inspect it properly — not just the first few frames, since a keyframe-interval problem might only show up later in the clip:

```bash
curl -s -o "$SCRATCHPAD/hero.mp4" "<url>"

# Codec / profile / pixel format / resolution
ffprobe -v error -select_streams v:0 \
  -show_entries stream=codec_name,profile,pix_fmt,width,height,level \
  -of default=nw=1 "$SCRATCHPAD/hero.mp4"

# Every frame's keyframe flag — count I vs non-I, don't just eyeball the first few
ffprobe -v error -select_streams v:0 \
  -show_entries frame=key_frame,pict_type -of csv "$SCRATCHPAD/hero.mp4" \
  | sort | uniq -c

# Duration, for a sanity check against what the panel/schema default will claim
ffprobe -v error -show_entries format=duration -of default=nw=1 "$SCRATCHPAD/hero.mp4"
```

Interpreting the results — report all three findings to the user, but **do not block on any of them**; this is diagnostic guidance for setting expectations, not a hard gate on proceeding:

- **Keyframe count.** If literally every frame reports `key_frame=1` (i.e. the `uniq -c` output has exactly one line), every seek lands on a real, independently-decodable frame with zero inter-frame decode chain — this is the ideal case and matches both reference assets. If some frames are not keyframes (a normal long-GOP encode, which is the overwhelming default for most video export tools), scrubbing between keyframes forces the decoder to walk forward through a chain of predicted frames to reconstruct the target — this is real, visible, unavoidable-in-JS stutter. Tell the user plainly: if they control the source, re-exporting with every frame forced as a keyframe (`ffmpeg -g 1 ...`, or the equivalent "keyframe interval: 1" setting in whatever tool produced it) is what actually fixes this class of problem; no amount of `component.tsx` cleverness papers over a genuine decode-chain cost, because the cost is in the codec bitstream itself, not in how the code drives `currentTime`.
- **Profile** (from `stream=profile`). `Constrained Baseline` is the cheapest to decode per seek of the common H.264 profiles and is what `ritual-scroll-hero`'s reference asset uses. `High` (`sticky-video-scroll-hero`'s reference asset) and other heavier profiles still work correctly with this pattern — that's the entire point of the deadlock-safety timeout (hard rule below) — but expect a visibly less silky feel under a fast scroll fling, especially on lower-power hardware or a heavily-loaded main thread. Note whichever profile you found in your final report so nobody is later surprised that two video blocks built with "the same command" don't feel identical.
- **Duration.** Sanity-check it's a reasonable hero-clip length (a handful of seconds, not e.g. a multi-minute file someone pasted the wrong link for) and that it roughly matches what you're about to write as the effective "scrub range" — the video plays start-to-end exactly once across the full pinned scroll span, so a much longer clip than the pin span is generous will mean the user never scrolls far enough to see its ending, and a much shorter one will mean long stretches of scroll holding on the last frame.

### If the asset needs ffmpeg work

If Step 3's findings are bad enough that shipping the asset as-is isn't acceptable (a real long-GOP encode, not all-keyframe; a profile heavier than `Constrained Baseline` on hardware where that matters; wrong aspect/crop for the pin geometry from Step 7) — and the user wants it fixed rather than shipped as-is — re-encode it locally in the scratchpad before touching any of the block's files:

```bash
# Force every frame to be an independent keyframe (fixes the long-GOP case)
ffmpeg -y -i "$SCRATCHPAD/hero.mp4" -c:v libx264 -profile:v baseline -g 1 -pix_fmt yuv420p -an "$SCRATCHPAD/hero-reencoded.mp4"
```

Drop `-an` if the clip actually has audio worth keeping (most hero clips are muted in markup regardless, per Step 6, so stripping it is usually safe). Adjust `-profile:v` to `main` or drop the flag entirely if `baseline`'s chroma/feature restrictions visibly degrade quality for this particular clip — re-encoding trades decode cost against visual fidelity, it isn't a free win.

Re-run Step 3's `ffprobe` commands against `hero-reencoded.mp4` to confirm the re-encode actually did what you intended (all frames `key_frame=1`, `profile=Constrained Baseline`) before going further — don't assume the flags worked.

Copy the re-encoded file into `public/assets/universal/<category>/<name>/` and reference it as `/assets/…`; `blocks:push` uploads it to each env when the block is pushed (`blocks:upload-media`; video ≤ 25 MB). Re-run Step 3's `ffprobe` checks against the committed file. If the user wants a CDN URL instead, they upload the file through the asset library UI at `/admin/registry/library`; then treat the URL they hand back like a pasted one, including Step 3's `curl -sI` and `ffprobe` checks, since the library's own processing could change the file.

---

## Step 4. `schema.ts` — add the video fields

Add these fields if the block doesn't already have them; if it does (e.g. it already has a plain `videoSrc` for a non-scrubbing video), update the defaults and add the new fields, but leave every unrelated field in the file untouched:

```ts
videoSrc: z.string().default('<desktopUrl>'),
videoPoster: z.string().default(''), // optional still frame shown before the video paints; leave '' if none exists yet
videoAlt: z.string().default('<a real, specific description of what the clip shows>'),
```

**Only if a real mobile URL was given in Step 2**, also add:

```ts
videoSrcMobile: z.string().default('<mobileUrl>'),
```

placed directly after `videoSrc`. **If no mobile URL was given, do not add this field at all** — not even with an empty-string or desktop-duplicate default. Per Step 2, "no mobile URL" means the mobile-specific plumbing is skipped everywhere, and an always-empty (or always-duplicate) field in the schema is exactly the kind of dead weight that's being avoided.

For `videoAlt`: don't invent generic filler like "Hero video" or "Background video" — describe what's actually in the frame (e.g. "Coffee beans falling slowly against a dark background", "A pizza transforming into a doner kebab"). If you can't tell from the URL or file name alone, extract a frame with `ffmpeg -y -i "$SCRATCHPAD/hero.mp4" -vf "select=eq(n\,0)" -vframes 1 "$SCRATCHPAD/frame0.png"`, look at it, and describe it — or ask the user. This is a real accessibility field, read by screen readers via the `<video aria-label>` in Step 6; it is not decorative boilerplate.

Add a short comment directly above `videoSrc`, in the same voice as the two reference `schema.ts` files, naming what you found in Step 3 (profile, all-keyframe or not) — future editors of this block need to know _why_ this particular asset was chosen and what its performance characteristics are, not just that a URL exists.

---

## Step 5. `component.tsx` — the scroll-scrub effect

Add these imports (merge with whatever the block already imports from `@foodo/blocks-runtime` — don't duplicate an existing `useReducedMotion` import):

```tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getScrollContainer, useReducedMotion } from "@foodo/blocks-runtime";
```

`gsap` and `gsap/ScrollTrigger` are allowlisted imports for `component.tsx` in this repo's block-authoring contract (`foodo-docs/block-build/04-component-tsx.md`) — they resolve through an import-map to a pinned CDN version at every real render surface (published block preview, page editor, production), even though this repo's own local admin app aliases `@foodo/blocks-runtime` to a stub for _its own_ direct-import tooling. Do not substitute a hand-rolled `requestAnimationFrame` loop or `IntersectionObserver` polling to avoid the dependency — that's exactly the harder-to-get-right path items 1–4 in the Background section already went through once.

At module scope, once, above the component function (not inside it — this is one-time global configuration, not per-render or per-mount work):

```tsx
gsap.registerPlugin(ScrollTrigger);

// Mobile browsers resize the viewport as the address bar collapses/expands
// while scrolling — without this, ScrollTrigger treats that as a real resize
// and recalculates start/end mid-scroll, making the scrub jump.
ScrollTrigger.config({ ignoreMobileResize: true });
```

Inside the component, two refs and the reduced-motion hook, declared alongside whatever other hooks the component already calls:

```tsx
const reduced = useReducedMotion();
const rootRef = useRef<HTMLElement | null>(null);
const videoRef = useRef<HTMLVideoElement | null>(null);
```

`rootRef` goes on whichever element's own height **is** the full pinned scroll span — not the sticky inner video wrapper, not a caption layer, the _outer_ element. See Step 7 before wiring the JSX `ref={rootRef}` attribute; getting this wrong doesn't crash anything, it just silently scrubs against the wrong scroll distance, which is a much harder bug to notice and diagnose than an error.

The effect itself — copy this whole shape verbatim. The only line that needs adapting per target block is the `start`/`end` comment inside `scrollTrigger` (and, if the target's pin geometry differs meaningfully from both references, the values themselves — see Step 7):

```tsx
useEffect(() => {
  const node = rootRef.current;
  const video = videoRef.current;
  if (!node || !video || !videoSrc || reduced) return;

  let tween: gsap.core.Tween | undefined;
  let primed = false;

  // Tween a plain proxy, not `video` directly — GSAP would otherwise write
  // `currentTime` (i.e. seek) every single tick regardless of whether the
  // browser finished resolving the previous one. A fixed-interval throttle
  // still lets seeks queue up during a fast scroll — each new value doesn't
  // cancel the last, it just piles on — so the video only "catches up" a
  // second or so after scrolling stops, once that backlog finally drains.
  // Gating on the real `seeked` event instead means at most one seek is
  // ever in flight: a fast scroll just keeps overwriting `pendingTime` with
  // the latest position, and the instant the in-flight seek resolves, that
  // latest position — not a queue of stale ones — is what gets applied
  // next. The video converges within one seek's actual latency on any
  // device, instead of an arbitrary interval that's either too slow (still
  // laggy) or too fast (queues up anyway).
  let seeking = false;
  let pendingTime: number | null = null;
  let seekTimeoutId: number | undefined;

  const clearSeekTimeout = () => {
    if (seekTimeoutId !== undefined) {
      window.clearTimeout(seekTimeoutId);
      seekTimeoutId = undefined;
    }
  };

  const beginSeek = (time: number) => {
    seeking = true;
    video.currentTime = time;
    clearSeekTimeout();
    // Safety net: if the target is effectively a no-op (already at, or a
    // hair from, that time), some browsers never fire `seeked` at all —
    // without this, `seeking` would stay stuck `true` forever the first
    // time that happens, permanently deadlocking the whole scrub (reads as
    // "stuck"/"blocked", not just laggy). Anything still "in flight" after
    // a generous window is treated as resolved instead, so the latest
    // pending scroll position (if any) still goes through.
    seekTimeoutId = window.setTimeout(onSeeked, 400);
  };

  const onSeeked = () => {
    clearSeekTimeout();
    seeking = false;
    if (pendingTime !== null) {
      const next = pendingTime;
      pendingTime = null;
      beginSeek(next);
    }
  };
  video.addEventListener("seeked", onSeeked);

  const applyTime = (time: number) => {
    if (seeking) {
      pendingTime = time;
      return;
    }
    beginSeek(time);
  };

  // `loadedmetadata` only guarantees `duration` is known, not that the
  // bytes are downloaded — a plain streamed `<video>` only buffers ahead of
  // the current playhead, so scrubbing before the rest of the clip has
  // arrived means a scroll-driven seek to a not-yet-buffered position has
  // to stall on a real network round trip ("stuck in between" scroll
  // positions — distinct from decode-seek lag). Waiting for full buffering
  // before enabling the scrub means every subsequent seek is instant,
  // network or not; for a short hero clip that's a brief wait, not a long
  // one.
  const isFullyBuffered = () => {
    if (!video.duration || !Number.isFinite(video.duration)) return false;
    if (video.buffered.length === 0) return false;
    return (
      video.buffered.end(video.buffered.length - 1) >= video.duration - 0.15
    );
  };

  const setupScrub = () => {
    if (tween || !isFullyBuffered()) return;

    const proxy = { time: 0 };
    tween = gsap.fromTo(
      proxy,
      { time: 0 },
      {
        time: video.duration,
        ease: "none",
        onUpdate: () => applyTime(proxy.time),
        scrollTrigger: {
          trigger: node,
          scroller: getScrollContainer(),
          // Match this to the pinned span's own geometry: 0 the instant the
          // video engages (the pinned section's top hits the viewport top),
          // 1 the instant it disengages (the section's bottom hits the
          // viewport top). For a plain `height: N * 100vh` pin wrapper,
          // 'top top' / 'bottom bottom' against `node` (the ref'd element
          // whose height *is* that `N * 100vh`) is exactly this — see
          // Step 7 before changing either of these two lines.
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          // No extra scrub-smoothing number: an unknown host page may
          // already ease raw scroll input (e.g. a Lenis-style smooth
          // scroller) — stacking GSAP's own smoothing on top of that
          // double-lags the catch-up, worst on slower hardware.
          scrub: true,
        },
      },
    );
  };

  setupScrub();
  video.addEventListener("loadedmetadata", setupScrub);
  video.addEventListener("progress", setupScrub);
  video.addEventListener("canplaythrough", setupScrub);

  // iOS/mobile Safari won't render a seeked frame until the video has
  // decoded at least one frame via play() — prime it silently, then pause
  // immediately. This first silent attempt can be deferred or blocked
  // outright (autoplay heuristics, data-saver mode), leaving the scrub
  // permanently stuck on frame 0 with no retry — so it's also retried on
  // the user's first real touch/scroll gesture, which browsers always
  // honor.
  const tryPrime = () => {
    if (primed) return;
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.then === "function") {
      playAttempt
        .then(() => {
          primed = true;
          video.pause();
          setupScrub();
        })
        .catch(() => {});
    }
  };

  tryPrime();

  const gestureEvents = ["touchstart", "scroll", "pointerdown"] as const;
  const onGesture = () => {
    tryPrime();
    setupScrub();
  };
  for (const evt of gestureEvents) {
    window.addEventListener(evt, onGesture, { passive: true, once: true });
  }

  return () => {
    clearSeekTimeout();
    video.removeEventListener("loadedmetadata", setupScrub);
    video.removeEventListener("progress", setupScrub);
    video.removeEventListener("canplaythrough", setupScrub);
    video.removeEventListener("seeked", onSeeked);
    for (const evt of gestureEvents) {
      window.removeEventListener(evt, onGesture);
    }
    tween?.scrollTrigger?.kill();
    tween?.kill();
  };
}, [reduced, videoSrc]); // add `videoSrcMobile` to this array too, but only if that field exists at all (Step 2/4)
```

Every closure variable here (`seeking`, `pendingTime`, `seekTimeoutId`, `tween`, `primed`) is declared fresh inside the effect body, not as component-level `useRef`/`useState` — this whole block of mutable state is scoped to one mount of one video element and is torn down and rebuilt from scratch on every re-run of the effect (i.e. whenever `reduced` or `videoSrc` change, and `videoSrcMobile` too if it exists). Do not hoist any of it out to survive across effect re-runs; that reintroduces exactly the kind of stale-closure bug the cleanup function here is written to avoid.

---

## Step 6. `component.tsx` — the `<video>` markup

**If a mobile URL was given** (Step 2/4), use two `<source>` children:

```tsx
const media = videoSrc ? (
  <video
    ref={videoRef}
    poster={videoPoster || undefined}
    autoPlay={reduced}
    muted
    loop={reduced}
    playsInline
    preload="auto"
    disablePictureInPicture
    aria-label={videoAlt}
    className="absolute inset-0 h-full w-full object-cover" // see the object-fit note below
  >
    {/* Lighter/cropped variant for narrow viewports — the browser picks
        whichever `<source>` matches, so this is a static HTML swap, not a
        JS `matchMedia` check; there's no flash of the wrong clip and no
        client-side re-fetch on resize. */}
    <source src={videoSrcMobile} type="video/mp4" media="(max-width: 767px)" />
    <source src={videoSrc} type="video/mp4" />
  </video>
) : videoPoster ? /* Fallback for when videoSrc is empty entirely (e.g. an author clears the
     field mid-edit): render the poster as a plain image through the host's
     Image primitive, same shape as either reference component.tsx. Do not
     render a native `<img>` directly — see 04-component-tsx.md's "Images"
     section for the two-step `useAsset` → `useHost().Image` contract if the
     poster comes through the asset picker rather than a bare URL. */
null : null;
```

**If no mobile URL was given**, there is exactly one `<source>` and no `videoSrcMobile` reference anywhere in the file:

```tsx
const media = videoSrc ? (
  <video
    ref={videoRef}
    poster={videoPoster || undefined}
    autoPlay={reduced}
    muted
    loop={reduced}
    playsInline
    preload="auto"
    disablePictureInPicture
    aria-label={videoAlt}
    className="absolute inset-0 h-full w-full object-cover"
  >
    <source src={videoSrc} type="video/mp4" />
  </video>
) : videoPoster ? null : null;
```

Every attribute on the `<video>` element is deliberate, not boilerplate — don't drop any of them when copying this into a differently-styled target block:

- **`muted`** — required for `autoPlay` to be honored by any browser's autoplay policy in the reduced-motion branch, and also required (independent of autoplay) for the `tryPrime()` play-then-pause trick in Step 5 to succeed without a user gesture.
- **`playsInline`** — without it, iOS Safari will attempt to hijack playback into a fullscreen native player the instant `play()` is called, which is exactly what `tryPrime()` calls.
- **`preload="auto"`** — asks the browser to start buffering immediately on mount rather than waiting for a play intent; this is what makes the full-buffering gate in Step 5 resolve quickly instead of only starting to fetch once the user scrolls into range.
- **`disablePictureInPicture`** — this is chrome for the _page_, not an ambient background element; a PiP affordance floating over a pinned hero video is a visibly broken UI, not a helpful browser feature.
- **`aria-label={videoAlt}`** — the accessible description from Step 4; a `<video>` with no accessible name is an accessibility failure, same class of issue as a missing `alt` on an `<img>`.

Reduced-motion behavior: when `reduced` is `true`, `autoPlay`/`loop` turn the video into a calm, scroll-independent ambient loop instead of either freezing on one frame or disabling the effect and rendering nothing — that ambient motion isn't scroll-linked, so it doesn't trigger the vestibular discomfort scroll-scrubbing specifically can, while still showing the block as intended rather than a blank or broken-looking element. Never branch reduced-motion to `return null` or a text placeholder; see `foodo-docs/block-build/09-motion-and-scroll.md` under "Reduced motion — what 'support' means" for the general rule this specific pattern is one instance of.

`object-cover` vs `object-contain`: default to `cover` (any crop is acceptable at any viewport). Switch to `contain` — `sticky-video-scroll-hero`'s choice, because its clip's subject spans nearly the full width of a landscape frame and `cover` would crop straight through it on a tall/narrow viewport — **only if** the video's own baked-in background color closely matches the section's own background color, so the letterboxing `contain` introduces has no visible seam to give it away. If those two colors don't already match, `contain` will look like an obvious visual bug (colored bars) rather than an intentional design choice — in that case, either accept the crop from `cover`, or fix the section's background color to match the video's, before reaching for `contain`.

---

## Step 7. `component.tsx` — confirm the pin geometry matches `rootRef`

This is the one part of the pattern that is genuinely block-specific — read this step carefully rather than skimming it, because getting it wrong produces no error, just a silently-wrong scroll mapping that's hard to notice in a quick glance and hard to diagnose later.

The `scrollTrigger.start: 'top top'` / `end: 'bottom bottom'` in Step 5 assumes `node` (`rootRef.current`) is the element whose own rendered height equals the _entire_ scroll distance the video should stay pinned for — no more, no less. Both reference blocks build this the same way:

```tsx
<section ref={rootRef} /* ... */>
  <div style={{ position: "relative", height: `${N}vh` }}>
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {media}
        {/* any chrome that should stay pinned alongside the video — logo, nav, ticker */}
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0 }}>
      {/* caption/scene layers, each positioned at `top: ${i * 100}vh`, height: '100vh' */}
    </div>
  </div>
</section>
```

`<section>` here has no explicit height of its own — it sizes to its single child, so its rendered height _is_ `N vh`, and `rootRef` on the `<section>` and on that inner `relative` div would measure identically. Either is fine to ref; the two references differ on which one they pick (`ritual-scroll-hero` refs the `<section>`, `sticky-video-scroll-hero` also refs the `<section>`) — the constant is that it's the outermost element whose height equals the full span, not the inner `sticky` layer (whose height is fixed at `100vh` regardless of `N`) and not a caption layer (each of which is only `100vh` tall, positioned at its own offset).

`N` — how many viewport-heights the pin lasts for — is itself block-specific: `sticky-video-scroll-hero` uses `scenes.length * 100`, one full viewport per caption scene; `ritual-scroll-hero` uses a fixed `HERO_VH + RITUAL_VH` (`100 + 170`) because its second "scene" is a denser block of copy that needs more room to breathe than a flat `100vh` would give it. Pick whichever makes sense for the target block's own captions/scenes — there is no single correct formula, only the requirement that whatever `N` you land on is reflected consistently in both the CSS `height` and (implicitly, via `'bottom bottom'` against that same element) the `scrollTrigger`.

If the target block's layout doesn't already look roughly like the structure above, **build that structure first**, verify it visually (the video should stay pinned while captions scroll past it, even before any scrub logic exists — a plain `autoPlay loop` video in that markup should already look right), and only then move on to Step 5's effect. Do not try to make the effect "work around" a different geometry; adapt the geometry to match instead.

---

## Step 8. `panel.yaml` — Media group fields

Add or update these fields in the block's `media` (or equivalently-named) field group — match the exact label wording style used in the two reference `panel.yaml` files so the CMS editor UI reads consistently across the block library:

```yaml
- path: videoSrc
  widget: text
  label: Video URL (MP4, hosted, all-keyframe encoded)
  default: "<desktopUrl>"

- path: videoPoster
  widget: imagePicker
  label: Poster / fallback image
  default: ""

- path: videoAlt
  widget: text
  label: Video description (accessibility)
  default: "<same value as schema.ts>"
```

**Only if a real mobile URL was given in Step 2**, also add — directly after `videoSrc`, matching where it sits in `schema.ts`:

```yaml
- path: videoSrcMobile
  widget: text
  label: Video URL — mobile variant (optional, falls back to the URL above)
  default: "<mobileUrl>"
```

**If no mobile URL was given, do not add this field.** Same reasoning as Step 4: this is skipped entirely, not defaulted to a duplicate.

Every default here must exactly match the corresponding default in `schema.ts` from Step 4 — a mismatch between the two is the kind of thing the block checklist's cross-file check exists to catch (Step 11), so don't trust a manual copy-paste.

---

## Step 9. `meta.yaml` — tag it

Add `gsap` to the block's `tags:` list if it isn't already present — this is how other blocks in the library that use GSAP (`features/horizontal-steps-scroll`, `hero/donut-glaze-animation`) are tagged, and it's how a future search/filter over "which blocks use GSAP" would find this one.

Leave `theme.required` to the token lint: `bun run blocks:lint-tokens <category>/<name> --fix` syncs it (Step 11).

---

## Step 10. Sync any template or showcase page that hard-codes this block's props

```bash
grep -rl '"block": "<name>"' src/projects/universal/templates/*/template.json   # templates refer to blocks by registry name
grep -rl 'universal:<category>/<name>' src/projects/universal/pages/*.config.json  # showcase pages use the local id
```

If any match's `props` (a template's `{ "block": "<name>", "props": … }`, or a showcase page's `blocks[].props`) hard-codes a full, literal prop set for this specific block instance (rather than the page relying on the block's own schema defaults), update `videoSrc` there too, to the exact same value written in Steps 4 and 8 — and `videoSrcMobile` as well, **but only if that field exists at all** (i.e. only if a mobile URL was given in Step 2). If no mobile URL was given, do not add a `videoSrcMobile` key to the template or page config either — leave it absent, exactly as it is in `schema.ts` and `panel.yaml`.

**Do not skip this step because Steps 4 and 8 already look complete.** This exact gap is what happened with both reference blocks: `schema.ts` and `panel.yaml` were updated first, and the page-preview UI kept showing the old, stale video anyway — because a template's or page config's literal `props.videoSrc` string is read at render time and silently shadows whatever default `schema.ts` declares. A block's schema default only matters for instances that don't override it; any template or page config that pins a literal value for this prop takes precedence over that default, full stop, regardless of how correct the schema and panel are.

---

## Step 11. Run the block checklist

Run the block checklist (`.claude/skills/block-checklist/SKILL.md`) on `<category>/<name>`: its automated checks in full, plus the sections this retrofit touches (runtime contract, responsive, images/media, `meta.yaml`, `panel.yaml`) and the cross-file `schema.ts` ↔ `panel.yaml` check — a rushed copy-paste between Steps 4 and 8 is exactly the mismatch it catches. Also run:

```bash
bun run templates:check   # only if Step 10 touched a template
```

Confirm each exits cleanly and the block still appears in the registry's output count.

**Don't run `/upload-block` at the end of this command.** The registry description is a separate, user-invoked step.

---

## Step 12. Manually exercise it before declaring done

Static checks (the block checklist) confirm the files are well-formed; they cannot confirm the scrub actually feels right, because that's a runtime, human-perceptible property. Preview the block and actually scroll through it, checking each of the following — this maps directly onto the five failure modes in the Background section, in the same order, so a problem found here tells you which one to go re-read:

1. **Scroll down slowly through the whole pinned span.** The video should visibly advance smoothly and continuously, roughly in step with how far you've scrolled, reaching (or very nearly reaching) its last frame right as the pin releases. If it doesn't move at all → failure mode 1 (check you're not accidentally depending on `observeScrollProgress`). If it finishes way early or is barely partway through when the pin releases → failure mode 2 (check the `start`/`end` mapping against the actual pin height from Step 7).
2. **Scroll back up through the same span.** The video should play in reverse, in step with the upward scroll, not jump or stay frozen on the way back.
3. **Scroll down fast (a real fast mouse-wheel flick or trackpad swipe, not a slow deliberate drag), then stop abruptly.** The video should catch up to wherever you stopped within roughly one seek's worth of latency — a small, barely-perceptible beat is fine; a full second or more of continued catch-up after you've already stopped scrolling is failure mode 3.
4. **Do that same fast-scroll-then-stop a few times in a row, in both directions, including stopping at a position you've already visited before** (this is what's most likely to trigger a no-op-seek target). If the video ever stops updating entirely and never recovers no matter how much you keep scrolling → failure mode 4 (confirm the safety-net `setTimeout` in `beginSeek` is actually present and wired to `onSeeked`, not accidentally dropped in the copy).
5. **If it works but feels a notch less smooth than the reference blocks under a fast flick specifically** (not stuck, just less silky), that's expected exactly when Step 3 found a heavier codec profile — this is failure mode 5, and per the Background section, it is not something further `component.tsx` changes can close; only a different source encode can.
6. **Emulate `prefers-reduced-motion: reduce`** (devtools rendering tab, or your OS accessibility settings) and reload. The video should autoplay/loop calmly with no scroll-linked motion at all, and the block should still render fully — never a blank block, never a frozen single frame standing in for "no motion."
7. **Narrow the viewport below 767px** (or your device toolbar's mobile preset) if a mobile video URL was provided, and confirm the lighter clip is the one actually loading (check the network panel, not just that something plays) — a mismatched `media` query or a typo in the breakpoint value would silently fall through to the desktop source on mobile, defeating the bandwidth optimization without breaking anything visibly.

---

## Step 13. Report

```
✓ Scroll-scrubbed video hero applied: universal:<category>/<name>
  Desktop video: <desktopUrl>
    profile: <e.g. Constrained Baseline / High>, all-keyframe: <yes/no>, duration: <Ns>
  Mobile video:  <mobileUrl>   — or, if none was given: "not provided — desktop video
                                  used at every viewport; videoSrcMobile omitted from
                                  schema.ts/panel.yaml/component.tsx entirely"

  schema.ts        videoSrc / videoPoster / videoAlt added (+ videoSrcMobile, only if a
                   mobile URL was given), with an encoding-characteristics comment above
                   videoSrc
  component.tsx    scroll-scrub effect (proxy tween, seek-ack gating + deadlock-safety
                   timeout, full-buffering gate, decoder priming + gesture retry) wired;
                   rootRef confirmed on <element>, pin span is <N>vh; single <source>
                   (or two, if a mobile URL was given)
  panel.yaml       Media group fields added/updated, defaults matched to schema.ts
  meta.yaml        tagged `gsap`
  template.json / <showcase>.config.json   synced videoSrc (+ videoSrcMobile, only if
                   that field exists) — or: "no hardcoded props found for this block —
                   nothing to sync"

  block checklist: ✓ (lint-tokens 0 errors · blocks:check · tests · cross-file consistent)
  (/upload-block intentionally not run — run it yourself if/when wanted)

Manually exercised: slow scroll, fast scroll + stop (both directions, repeated), reduced-
motion emulation<, mobile-breakpoint source swap — only if a mobile URL was given> — all
behaving as expected.
```

If anything from Step 12's checklist didn't come back clean, do not report success — say exactly which check failed and which failure-mode number from the Background section it maps to, then go fix that before reporting again.

---

## Hard rules

Each rule below is annotated with the failure-mode number from the Background section it directly prevents, so a future edit that considers relaxing one of these can look up exactly what broke last time.

1. **Never `fetch()`/`XMLHttpRequest` in `component.tsx`** to preload or pre-buffer the video, even though it would superficially solve the same "wait for it to be ready" problem the buffering gate solves. This is explicitly forbidden by the block-authoring contract (`foodo-docs/block-build/04-component-tsx.md`, "What you must NOT do" table: "blocks are pure render; data comes through props"). Use the native `buffered`/`progress`/`canplaythrough` gate from Step 5 instead — it achieves the same outcome (never seek into an unbuffered range) without violating the contract.
2. **Never throttle seeks with only a fixed millisecond interval**, no matter how well-tuned the number seems in isolation. (Failure mode 3.) It queues stale seeks during a fast scroll and produces the "scroll fast, wait about a second, then it catches up" symptom regardless of what the interval value is — a smaller interval just means the backlog is smaller but still nonzero; a larger one just means it's more noticeable. Always gate on the real `seeked` event (single seek in flight, latest position wins).
3. **Always pair the `seeked` gate with the safety-net `setTimeout`.** (Failure mode 4.) The `seeked`-only version is a genuine improvement over a fixed interval, but on its own it has exactly one failure path — a browser skipping `seeked` on a no-op seek — that turns into a permanent, silent deadlock rather than a degraded experience. The timeout is cheap insurance against a failure mode that is rare per-seek but guaranteed to eventually occur across enough scroll positions and enough users.
4. **Always `scroller: getScrollContainer()`** in the `scrollTrigger` config, even though it will resolve to plain `window` in the overwhelming majority of render surfaces. Omitting it breaks specifically in nested-scroller preview surfaces (the page editor's own scroll container, not the browser window) — see `foodo-docs/block-build/09-motion-and-scroll.md`, Pattern D. This costs nothing to include and saves a very confusing "works everywhere except inside the editor" bug report later.
5. **Always `ScrollTrigger.config({ ignoreMobileResize: true })`**, once, at module scope, not per-mount. (Adjacent to failure mode 2.) Without it, a mobile browser's address-bar collapse/expand mid-scroll is misread by `ScrollTrigger` as a real viewport resize, which triggers a geometry recalculation mid-gesture and makes the scrub visibly jump.
6. **Always `disablePictureInPicture`, `muted`, `playsInline`, `preload="auto"`** on the `<video>` — see Step 6 for why each one specifically matters; none of the four is cosmetic.
7. **Always respect `useReducedMotion()`** by skipping the entire effect and falling back to a calm `autoPlay`/`loop` ambient video — never a frozen single frame, and never `return null` or a text placeholder standing in for the block. This is the general accessibility rule from `foodo-docs/block-build/09-motion-and-scroll.md` applied to this specific pattern.
8. **Never assume a given asset is all-keyframe or Constrained-Baseline-cheap to decode.** (Failure mode 5.) Inspect it with `ffprobe` in Step 3 and report honestly what you found, but the effect's own safety nets — the buffering gate, the seek-ack gate, and the deadlock-safety timeout — are precisely what make the pattern correct on a heavier asset too. Do not skip any of those three "because the asset looked fine" in a quick glance; "looked fine" is not the same claim as "verified all-keyframe, Baseline profile," and the two reference blocks themselves demonstrate a real gap between the two.
9. **Always sync any template or showcase page that hard-codes this block's props** (Step 10) after touching `schema.ts`/`panel.yaml` defaults. A schema default that's correct but shadowed by stale literal template or page-config props is functionally indistinguishable, from the outside, to "I forgot to update the schema" — the debugging cost of figuring out _which_ of the two actually happened is exactly why this step exists as its own numbered item rather than a footnote.
