---
description: "Reference for building blocks that render interactive 3D GLB models (React Three Fiber): a scroll-driven hero with floating models, or a static interactive showcase/carousel with drag-rotate and zoom"
argument-hint: "[category/name] [GLB URLs]"
---

# /3d-model-block

Reference guide for building Foodo blocks that render interactive 3D GLB models. Covers two distinct patterns, each captured from a real build — read "Which pattern applies?" first, then jump to that section. Rules under "Universal, both patterns" apply regardless of which one you're building.

## Where the block goes, and the rules it follows

- **Folder**: `src/projects/universal/blocks/<olivv-category>/<name>/`, the
  category chosen by what the block does (a dish carousel is `menu`, a
  scroll-driven opener is `hero`). The leaf is the Olivv registry name:
  globally unique, never renamed after a push. Layout and naming:
  `docs/block-standards.md` §1. The 3D blocks in the library today are all
  in `menu/` (`signature-showcase`, `signature-carousel`,
  `signature-orbit-showcase`, `ar-menu-showcase`, `finest-showcase`…): read
  one before starting.
- **Tokens**: `docs/block-standards.md` §3. Everything outside the canvas
  (section background, headings, captions, arrows, buttons) is
  `var(--token, <design value>)`, with text on the foreground paired with its
  surface. Colours that must be real values inside three.js (lights,
  materials, clear colour) can't be CSS variables: mark each line
  `// token-lint-ignore: three.js colour`, or read the theme at runtime with
  `getComputedStyle(el).getPropertyValue('--brand-primary')`.
- **Files**: `data.ts` is `export default {};`; responsive layout uses
  container queries (block-standards §4); GLB and image defaults are
  `/assets/…` files under `public/assets/` or full external URLs (the CDN
  set at the end of this file).
- **Registry fields**: a `registry:` section in the block's `meta.yaml`
  (block-standards §1); dish showcases are restaurant specific
  (`industries: [restaurants]`).
- **Done when**: the block passes the block checklist
  (`.claude/skills/block-checklist/SKILL.md`), every step, plus the
  interaction checks under "Testing interaction" below.

---

## Which pattern applies?

- **Pattern A — scroll-driven hero** (floating/travelling models, cluster scatter, `framer-motion` + `lenis`): a full-page hero where the model(s) react to scroll position. Captured from an earlier scroll-driven hero build that is no longer in this repo; the code below is the reference. See "Pattern A" below.
- **Pattern B — static interactive showcase** (a fixed circle/carousel the visitor can drag-rotate and scroll-zoom, e.g. a dish carousel): captured from `menu/signature-showcase`. See "Pattern B" below.

Don't default to Pattern A's scroll/spring machinery for a Pattern B block — it leans on `framer-motion` (`useSpring`, `useMotionValue`, `useAnimationFrame`, `useReducedMotion`), which is fine for Pattern A's use case but is NOT what makes a static showcase work, and pulling it in unnecessarily is exactly the kind of mismatch that cost a lot of back-and-forth the first time this was tried.

---

## Universal, both patterns

- **Never `OrbitControls`.** Pattern A: it fights Lenis's wheel-event interception (see Pattern A rule 1). Pattern B: it's still banned as a hard rule of this block library — build drag-rotate/zoom by hand instead (see Pattern B below). Both patterns rotate the mesh in `useFrame`, never the camera, for auto-rotation.
- **Always a `CanvasErrorBoundary`** around every `<Canvas>` — a bad GLB URL or WebGL context loss must not crash the block.
- **`modelSrc` per-item, optional, falls back to a flat photo.** Never a block-wide single model — an array of dishes/items each with their own optional `modelSrc` (empty string default) plus a required `imageSrc` fallback is the established shape.
- **Verify every stock/fallback photo before using it.** `curl` the URL and view it with the `Read` tool — confirm it actually depicts the named dish/item, not just "some food photo." A generic placeholder reused across multiple items is a real, recurring bug in this codebase, not a hypothetical: it shipped wrong (mismatched dish photos) and separately broke an ambient-glow effect that depended on each photo's own composition (see Pattern B's "Ambient glow / blur" section).

---

## Pattern A: scroll-driven hero (floating + travelling models)

Captures every pattern and hard-won fix from that earlier scroll-driven hero build (no longer in this repo, so this section is the reference). `framer-motion` and `lenis` are allowed; respect reduced motion (below).

### Stack (allowlisted)

| Library              | Role                                                                  |
| -------------------- | --------------------------------------------------------------------- |
| `@react-three/fiber` | R3F — React renderer for Three.js (`Canvas`, `useFrame`, `useThree`)  |
| `@react-three/drei`  | R3F helpers — use sparingly; `OrbitControls` is banned (see below)    |
| `three`              | Raw Three.js — used for `GLTFLoader` and type imports only            |
| `framer-motion`      | Scroll tracking, springs, `useAnimationFrame`, `useMotionValue`       |
| `lenis`              | Smooth-scroll driver — eases `window.scrollY` at 60fps for FM to read |

---

### Non-negotiable rules (learned the hard way)

#### 1. Never use `OrbitControls` on any canvas in this block system

`OrbitControls` registers its own wheel event listeners on each canvas. Lenis also intercepts wheel events at window level. When scroll stops, OrbitControls receives Lenis's final easing ticks as wheel events and nudges the camera — causing a visible 1–2 frame flicker on every canvas that has OrbitControls. **Remove it entirely.** Auto-rotation is handled by rotating the model mesh in `useFrame`, not by moving the camera.

#### 2. Never put `CameraRig` and `OrbitControls` in the same Canvas

They both write to the same camera object in different `useFrame` calls. Whichever runs second overwrites the first — the camera fights itself every frame.

#### 3. Never apply CSS `scale` transform to an element that contains a WebGL `<canvas>`

CSS `scale` on a canvas ancestor triggers a browser compositor + WebGL framebuffer sync gap. When the scale spring settles after scroll stops, the compositor briefly shows a stale WebGL frame at the new scale before R3F can re-render. This produces a visible flicker. Use `opacity` for enter/exit transitions instead — opacity does not cause this artifact.

#### 4. Load GLB files imperatively with `GLTFLoader`, never with `useGLTF`/`Suspense`

`useGLTF` wraps `Suspense` — a failed load or slow CDN causes the whole Canvas to suspend and potentially unmount. The imperative pattern keeps failures silent and the rest of the block functional.

#### 5. No spring on opacity

Springs produce lag and micro-overshoot. On opacity this causes a visible trailing ghost. Use `useMotionValue` directly and set opacity to 1 (or the exact target) each frame.

---

### Core component architecture

#### CanvasErrorBoundary

Always wrap every `<Canvas>` in a class-based error boundary. A bad GLB URL or WebGL context loss should not crash the block.

```tsx
class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { errored: boolean }
> {
  state = { errored: false };
  static getDerivedStateFromError() {
    return { errored: true };
  }
  render() {
    if (this.state.errored) return this.props.fallback ?? null;
    return this.props.children;
  }
}
```

#### GLB loading — imperative, cancellable

```tsx
function ModelInner({ src, autoRotate }: { src: string; autoRotate: boolean }) {
  const [scene, setScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    const loader = new GLTFLoader();
    loader.load(src, (gltf) => {
      if (!cancelled) setScene(gltf.scene);
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (scene) return <GlbScene scene={scene} autoRotate={autoRotate} />;
  return null;
}
```

#### Model auto-rotation — rotate the mesh, not the camera

```tsx
function GlbScene({ scene, autoRotate }: { scene: THREE.Group; autoRotate: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (autoRotate && ref.current) ref.current.rotation.y += delta * 0.4; // 0.4 rad/s
  });
  return <primitive ref={ref} object={scene} />;
}
```

#### CameraRig — for the floating/travelling model only

Tilts the camera in sync with the lemniscate float angle. Pass `thetaRef` (a ref, not state) to avoid re-renders.

```tsx
function CameraRig({
  thetaRef,
  baseCameraY,
}: {
  thetaRef: RefObject<number>;
  baseCameraY: number;
}) {
  useFrame(({ camera }) => {
    camera.position.y = baseCameraY + Math.cos(2 * thetaRef.current) * 0.4; // ±0.4 tilt
    camera.lookAt(0, 0, 0);
  });
  return null;
}
```

#### ModelCanvas — the reusable canvas wrapper

```tsx
function ModelCanvas({
  src,
  autoRotate = true,
  fov = 40,
  cameraY = 1.5,
  cameraZ = 2.5,
  thetaRef,
}: {
  src: string;
  autoRotate?: boolean;
  fov?: number; // CMS-editable — lower = telephoto, higher = wide
  cameraY?: number; // CMS-editable — camera height
  cameraZ?: number; // CMS-editable — camera distance
  thetaRef?: RefObject<number>;
}) {
  const cameraPosition: [number, number, number] = [0, cameraY, cameraZ];
  return (
    <CanvasErrorBoundary>
      <Canvas
        camera={{ position: cameraPosition, fov }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />
        <ModelInner src={src} autoRotate={autoRotate} />
        {/* CameraRig OR nothing — NEVER OrbitControls */}
        {thetaRef && <CameraRig thetaRef={thetaRef} baseCameraY={cameraY} />}
      </Canvas>
    </CanvasErrorBoundary>
  );
}
```

---

### Lemniscate float animation

The Lemniscate of Bernoulli (figure-8 path) is used for the hero model's idle float. It runs inside `useAnimationFrame`, which is called every RAF tick by Framer Motion.

```
scale = 2 / (3 - cos(2θ))
fx    = scale × cos(θ) × ampX
fy    = (scale × sin(2θ) / 2) × ampY
```

Amplitude:

- Desktop: `ampX = vw × 0.22`, `ampY = vh × 0.12`
- Mobile: `ampX = vw × 0.28`, `ampY = vh × 0.08`

Speed: `thetaRef.current += delta * 0.0009` (one full cycle ≈ 7s). Use a ref, not state.

---

### Scroll-driven travel animation

#### Spring setup (matches OG app smoothness)

```tsx
const rawX = useMotionValue(0);
const rawY = useMotionValue(0);
const springCfg = { stiffness: 80, damping: 20, mass: 0.5 };
const posX = useSpring(rawX, springCfg); // trailing lag = the "juicy" feel
const posY = useSpring(rawY, springCfg);
const posOpacity = useMotionValue(1); // NO spring on opacity — crisp fade
```

#### Live destination measurement — every frame via `getBoundingClientRect`

Do not use `useEffect` + `setTimeout` — the ref may not be mounted yet. Read the destination rect inside `useAnimationFrame` every frame. `getBoundingClientRect` is read-only and the browser caches layout between frames, so this is performant.

```tsx
useAnimationFrame((_, delta) => {
  const p = scrollYProgress.get();

  let scrollTargetX = 0;
  let scrollTargetY = window.innerHeight;
  const el = splitModelsRef.current;
  if (el) {
    const { left, top, width, height } = el.getBoundingClientRect();
    scrollTargetX = left + width / 2 - window.innerWidth / 2;
    scrollTargetY = top + window.scrollY + height / 2 - window.innerHeight / 2;
  }

  const scrollX = interp(p, [0.05, 0.85], [0, scrollTargetX]);
  const scrollY = interp(p, [0.05, 0.85], [0, scrollTargetY]);

  // Float fades out as user scrolls into the hero (0 → 30% scroll progress)
  const floatFade = p < 0.3 ? 1 - p / 0.3 : 0;
  let fx = 0,
    fy = 0;
  if (!reduced && floatFade > 0) {
    thetaRef.current += delta * 0.0009;
    const t = thetaRef.current;
    const s = 2 / (3 - Math.cos(2 * t));
    fx = s * Math.cos(t) * ampX * floatFade;
    fy = ((s * Math.sin(2 * t)) / 2) * ampY * floatFade;
  }

  rawX.set(scrollX + fx);
  rawY.set(scrollY + fy);
  posOpacity.set(1);
});
```

#### Piecewise linear interpolation helper

```tsx
function interp(t: number, input: number[], output: number[]) {
  if (t <= input[0]) return output[0];
  if (t >= input[input.length - 1]) return output[output.length - 1];
  for (let i = 0; i < input.length - 1; i++) {
    if (t <= input[i + 1]) {
      const pct = (t - input[i]) / (input[i + 1] - input[i]);
      return output[i] + pct * (output[i + 1] - output[i]);
    }
  }
  return output[output.length - 1];
}
```

---

### Cluster model scatter animation

Three models start stacked at the center, then spread to their positions as the about section scrolls into view.

```tsx
const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

// Scale offsets proportionally to model size (reference offsets designed at 440px)
const spread = effectiveSize / 440;

const x1 = useTransform(smoothProgress, [0.3, 0.6], [0, -220 * spread]);
const y1 = useTransform(smoothProgress, [0.3, 0.6], [0, -150 * spread]);
const r1 = useTransform(smoothProgress, [0.3, 0.6], [0, -20]); // rotate stays fixed

const y2 = useTransform(smoothProgress, [0.3, 0.6], [0, 180 * spread]);
const r2 = useTransform(smoothProgress, [0.3, 0.6], [0, 8]);

const x3 = useTransform(smoothProgress, [0.3, 0.6], [0, 220 * spread]);
const y3 = useTransform(smoothProgress, [0.3, 0.6], [0, -150 * spread]);
const r3 = useTransform(smoothProgress, [0.3, 0.6], [0, 20]);

const outerOpacity = useTransform(smoothProgress, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);
// NO outerScale — CSS scale on canvas containers causes compositor flicker
```

#### Container height formula

```tsx
// Exact geometry: vertical span of scattered models + 48px breathing room
const containerHeight = Math.ceil(330 * spread + effectiveSize) + 48;
```

---

### Lenis smooth-scroll setup

Lenis intercepts wheel events, lerps scroll position via RAF, writes smoothed value back to `window.scrollY`. Framer Motion's `useScroll` reads this — so FM gets a continuous 60fps eased value instead of raw scroll jumps.

```tsx
useEffect(() => {
  if (reduced) return;
  const win = window as Window & { __lenis?: Lenis };
  if (win.__lenis) return; // page-level Lenis already running — don't double-init

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // exponential ease-out
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  });
  win.__lenis = lenis;

  let frame: number;
  function raf(time: number) {
    lenis.raf(time);
    frame = requestAnimationFrame(raf);
  }
  frame = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(frame);
    lenis.destroy();
    delete win.__lenis;
  };
}, [reduced]);
```

---

### CMS props — what to expose for any 3D model block

#### Schema fields to always include

```typescript
// Per model:
somethingModelSrc: z.string().default('https://...input.glb'),

// Canvas sizes (separate desktop / mobile):
somethingModelSize: z.number().min(200).max(1200).default(700),
somethingModelSizeMobile: z.number().min(100).max(600).default(260),

// Camera (shared across all canvases in the block):
modelFov: z.number().min(10).max(100).default(40),
modelCameraZ: z.number().min(0.5).max(10).default(2.5),
modelCameraY: z.number().min(0).max(5).default(1.5),
```

#### Panel widget types

```yaml
- path: somethingModelSrc
  widget: text
  label: Model (GLB URL)
  help: Paste a publicly accessible .glb URL.

- path: somethingModelSize
  widget: number
  label: Model size — desktop (px)
  min: 200
  max: 1200
  step: 10

- path: modelFov
  widget: number
  label: Field of view (°)
  min: 10
  max: 100
  step: 1
  help: Lower = telephoto / zoomed in. Higher = wide angle.

- path: modelCameraZ
  widget: number
  label: Camera distance
  min: 0.5
  max: 10
  step: 0.1
  help: Higher = zoomed out.

- path: modelCameraY
  widget: number
  label: Camera height
  min: 0
  max: 5
  step: 0.1
```

---

### Mobile sizing pattern

Decide "mobile" from the block's own width, not the window's: the Olivv
editor canvas resizes the block's container, so `window.innerWidth` and
viewport `matchMedia` don't change there (`docs/block-standards.md` §4).

```tsx
const rootRef = useRef<HTMLElement>(null);
const [narrow, setNarrow] = useState(false);
useEffect(() => {
  const el = rootRef.current;
  if (!el) return;
  const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 768));
  ro.observe(el);
  return () => ro.disconnect();
}, []);
const effectiveSize = narrow ? modelSizeMobile : modelSize;
```

Always expose separate desktop and mobile size props. Mobile default should be roughly 60% of desktop default (e.g. 700 desktop → 260 mobile, 440 desktop → 260 mobile).

(`signature-showcase`'s `useEffectiveModelSize` still uses a viewport
`matchMedia('(min-width: 1024px)')`; it predates the container rule. Use the
container version above in new blocks.)

---

### Reduced motion pattern

Always wrap all animation in a `useReducedMotion()` check. The reduced path renders the same models in their final (non-animated) positions. Static `transform` strings replace `motion.div` + spring-driven values.

```tsx
const reduced = useReducedMotion() ?? false;

if (reduced) {
  return (
    <div style={{ position: 'absolute', transform: 'translate(-220px,-150px) rotate(-20deg)', ... }}>
      <ModelCanvas src={src} autoRotate={false} />
    </div>
  );
}
// animated path below...
```

---

### What stays hardcoded (not CMS)

These are intentionally fixed — exposing them would create support burden without meaningful user benefit:

- Model auto-rotation speed (`delta * 0.4`)
- Lemniscate float speed (`delta * 0.0009`) and amplitude (vw/vh percentages)
- Spring physics (`stiffness: 80, damping: 20, mass: 0.5`)
- Cluster scatter animation timing (`[0.3, 0.6]` scroll range)
- Lighting setup (ambient + directional + point)
- CameraRig tilt amplitude (±0.4)
- Scroll travel range (`[0.05, 0.85]` of scroll progress)

---

## Pattern B: static interactive showcase (carousel, drag-rotate, zoom)

Captures every pattern and hard-won fix from the `menu/signature-showcase` build (`src/projects/universal/blocks/menu/signature-showcase/`) — a fixed circle showing one dish's GLB at a time, with prev/next arrows, that the visitor can drag to rotate and scroll to zoom. No `framer-motion`, no scroll-driven positioning — everything here is local component state plus plain DOM events.

### This renders through the sandboxed iframe — two CSP gaps to know about

Any block importing `@react-three/fiber`/`@react-three/drei` gets compiled with `renderRequirements.isolation: 'iframe'` and mounts inside `IframeRuntime`'s sandboxed `<iframe sandbox="allow-scripts">` (see `src/registry/iframe-runtime.tsx`), not the plain in-page runtime simple blocks use. That sandbox's CSP has already needed two fixes for 3D content specifically — if a future block hits either symptom below, the fix is already in `iframe-runtime.tsx`; you shouldn't need to touch it again, but know why it exists:

1. **Flat white/untextured model, geometry renders fine.** `@react-three/drei`'s `useGLTF` unconditionally sets up Draco/KTX2/Meshopt decoder support on load — regardless of whether the specific GLB uses those extensions — and that setup calls `WebAssembly.instantiate()`. Without `'wasm-unsafe-eval'` in `script-src`, that throws and the texture-processing step never completes, so the material falls back to its bare (often white) `baseColorFactor`. Geometry loads fine because it doesn't need WASM.
2. **Same symptom, different cause: `THREE.GLTFLoader: Couldn't load texture`.** A GLB's *embedded* (bufferView-based) images get read by wrapping them in a `Blob` and `fetch()`-ing that `blob:` URL back — a `connect-src`-governed request, not `img-src` (there's no separate network request for embedded textures otherwise). `connect-src *` does **not** implicitly cover the `blob:` scheme; it must be listed explicitly, or every embedded texture fetch fails silently.

Diagnosing either: open the actual console error inside the sandboxed iframe (`page.frames().find(f => f.url() === '')` in Playwright — see "Testing" below) rather than guessing from the visual symptom alone; the two causes above look identical on screen.

### Camera: `<Canvas camera={{...}}>` is not reactive — and needs `lookAt`

```tsx
/**
 * `<Canvas camera={{...}}>` only constructs the default camera once, at
 * mount — it is not a reactive prop. If the Canvas only remounts when the
 * model source changes, panel sliders for fov/height/distance would
 * otherwise silently do nothing after that first mount.
 */
function CameraSync({ fov, cameraY, cameraZ }: { fov: number; cameraY: number; cameraZ: number }) {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, cameraY, cameraZ);
    // Without this, the camera keeps its default orientation (facing
    // straight down -Z) regardless of position — so raising `cameraY`
    // just points it over the model's head instead of tilting down at it,
    // and changing `cameraZ` (zoom) shifts how much that same un-aimed
    // offset shows up on screen. Two DIFFERENT controls (height, zoom) look
    // like they're "doing the same broken thing" for exactly this reason —
    // re-aiming every time either value changes is what decouples them.
    camera.lookAt(0, 0, 0);
    const perspective = camera as unknown as { fov?: number; updateProjectionMatrix?: () => void };
    if (typeof perspective.fov === 'number') {
      perspective.fov = fov;
      perspective.updateProjectionMatrix?.();
    }
  }, [camera, fov, cameraY, cameraZ]);
  return null;
}
```

Mount this as a child of `<Canvas>`, alongside the model — it renders nothing, it's a pure `useThree()` + `useEffect` side-effect component.

### Rotation: one shared ref as the single source of truth

```tsx
function RotatingModel({
  src,
  autoRotate,
  interacted,
  rotationRef, // MutableRefObject<number>, owned by the parent, shared with pointer handlers below
}: {
  src: string;
  autoRotate: boolean;
  interacted: boolean;
  rotationRef: MutableRefObject<number>;
}) {
  const { scene } = useGLTF(src);
  useFrame((_, delta) => {
    if (!interacted && autoRotate) rotationRef.current += delta * 0.4;
    scene.rotation.y = rotationRef.current; // ALWAYS read the ref, every frame, regardless of mode
  });
  return <primitive object={scene} />;
}
```

The key discipline: `useFrame` always reads `rotationRef.current` unconditionally, and only conditionally *writes* to it (auto-rotate advances it; a drag handler outside the Canvas writes to it directly). Two separate "modes" that each maintain their own notion of the current angle is what causes a jump-cut the instant a drag starts — a single ref that's always the live truth doesn't have that problem.

### Manual drag-rotate + scroll-zoom, since `OrbitControls` is banned

```tsx
function InteractiveModelViewer({ src, autoRotate, fov, cameraY, cameraZ }) {
  const rotationRef = useRef(0);
  const dragRef = useRef<{ pointerId: number; startX: number; startRotation: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [interacted, setInteracted] = useState(false); // a drag pauses auto-rotate; it resumes on its own after a short idle (see endDrag)
  const [zoomZ, setZoomZ] = useState(cameraZ);

  const minZoom = cameraZ * 0.45;
  const maxZoom = cameraZ * 2.4;

  // `useState(cameraZ)` only reads the prop on the very first render — a
  // LATER change to `cameraZ` itself (e.g. a panel "Camera distance" slider)
  // never touches `zoomZ` again on its own, so the panel control silently
  // stops doing anything after mount. This is what "Camera distance isn't
  // working" turned out to be, confirmed by reading the code (not guessed):
  // `zoomZ`'s only OTHER writer is the wheel handler, so re-syncing here
  // can never fight with it — it only fires on a genuine external change.
  useEffect(() => {
    setZoomZ(cameraZ);
  }, [cameraZ]);

  useEffect(() => () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    // `wheel` is one of the DOM events React's root listener binds
    // PASSIVELY by default — a synthetic `onWheel` prop's `preventDefault()`
    // is silently ignored and the page scrolls right past the model.
    // Attaching manually with `{ passive: false }` is the only way to
    // actually trap the scroll here.
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      // Deliberately does NOT setInteracted(true) — zoom moves the camera,
      // it isn't "driving" the model, so auto-rotate should keep spinning
      // through a zoom. Only a drag (below) pauses it.
      setZoomZ((z) => Math.min(maxZoom, Math.max(minZoom, z + e.deltaY * cameraZ * 0.0018)));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [cameraZ, minZoom, maxZoom]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId); // keeps tracking even if the cursor leaves the element
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current); // a fresh grab always wins over a pending resume
    dragRef.current = { pointerId: e.pointerId, startX: e.clientX, startRotation: rotationRef.current };
    setInteracted(true);
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    rotationRef.current = drag.startRotation + (e.clientX - drag.startX) * 0.012;
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === e.pointerId) dragRef.current = null;
    // If the "Auto-rotate" toggle still reads ON, a drag should only pause
    // it, not silently override that setting until the visitor picks a
    // different item — that's a mismatch between what the control says and
    // what actually happens. Resume from wherever `rotationRef` currently
    // sits (no jump, since `RotatingModel`'s `useFrame` always reads that
    // ref regardless of mode) once the visitor has actually let go for a
    // moment, not the instant they release.
    resumeTimerRef.current = setTimeout(() => setInteracted(false), 1800);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      style={{ width: '100%', height: '100%', touchAction: 'none' }} // touch-action:none stops touch-scroll during a drag
    >
      <ModelCanvas src={src} autoRotate={autoRotate} interacted={interacted} rotationRef={rotationRef} fov={fov} cameraY={cameraY} cameraZ={zoomZ} />
    </div>
  );
}
```

`minZoom`/`maxZoom` derive from the `cameraZ` default, so tuning the default distance (see below) automatically rescales the zoom range with it — no separate constant to keep in sync.

Two mistakes worth flagging by name, since both shipped once before being caught:

- **A drag stopping auto-rotate permanently** (instead of pausing it) is a real mismatch, not a stylistic choice — the toggle says "on," so it should mean "on." Resume-after-idle (above) is the fix; a hard permanent stop is the wrong default even though it's the more obvious thing to reach for first.
- **A panel slider that appears to do nothing after the first render** is very often this exact `useState(prop)`-never-resynced pattern, not a camera/rendering bug — check for a missing `useEffect(() => setState(prop), [prop])` before assuming the renderer is broken.

### Sizing: a decorative element bigger than its own anchor needs compensated spacing on EVERY side it overshoots

A sunburst/glow/ornament drawn larger than the circle it surrounds (e.g. 1.45× the circle's own box, centered on it) overshoots by `(ornamentSize - circleSize) / 2` in every direction. Any fixed spacing (a flex `gap`, a margin) between the circle and a neighboring element needs that overshoot added on top of normal breathing room — on **every** side it applies, not just the one you first notice:

```tsx
const effectiveSize = useEffectiveModelSize(DESKTOP_SIZE, MOBILE_SIZE); // real number, see below
const overshoot = effectiveSize * 0.225; // = (1.45x - 1x) / 2, i.e. half the ornament's extra size

// Below the circle (e.g. clearing an overshoot into a name/price block):
<div style={{ marginTop: Math.max(0, overshoot - 8) }}>...

// Above the circle (e.g. clearing an overshoot into a heading) — same
// formula, subtract whatever fixed gap already exists between them:
<div style={{ marginTop: Math.max(0, overshoot - existingGapPx) }}>...

// Beside the circle (e.g. prev/next arrows) — replace a fixed Tailwind gap
// with a computed one, same reasoning:
<div style={{ gap: overshoot + 24 }}>...
```

It's easy to fix the overshoot you can see in one screenshot (e.g. the bottom) and ship it, only to have someone flag the SAME unaddressed overshoot on a different side (e.g. the top, cutting into a heading) in the next round — check every direction the ornament actually extends into, not just the one currently visible in whatever screenshot prompted the fix.

### Making the model itself look bigger: camera distance, not container size

Growing the circle's own pixel size (`effectiveSize`) does NOT make the model look bigger relative to its frame — an R3F `<Canvas>` fills its container box, but the model's apparent size within that box is purely a function of camera distance/FOV, independent of the container's pixel dimensions. A bigger container with unchanged camera settings just means a bigger circle with the same amount of empty space around the model.

The actual lever is `cameraZ` (distance) — bring the camera closer. There's no formula for "the right value," it's dependent on the specific GLB's own scale — test a few live and pick one with clear headroom before it starts clipping against the circular mask.

Camera height (`cameraY`) and FOV can look like they're "doing the same thing" once `CameraSync` calls `lookAt(0,0,0)` (above) — raising the camera's Y also increases the actual 3D distance to the model (Pythagorean side-effect of climbing while staying aimed at the same point), the same "subject looks smaller/farther" result that widening the FOV produces through a completely different mechanism (lens compression, no position change at all). Not a bug, just two knobs with overlapping visual results — worth knowing so it doesn't get mistaken for one.

### Fixed default model size and camera distance — not panel-editable, deliberately

Earlier version of this pattern exposed model size (desktop/mobile) and camera distance/height/fov as panel sliders. In practice: model size interacts with the sunburst-overshoot math above closely enough that an arbitrary value risks clipping past the viewport on narrow phones or overlapping the arrows — and once a good default is found for a given ornament/circle ratio, there's rarely a reason to change it per-page. Consider fixing model size as a local constant (not a schema field) once you've confirmed good values at every breakpoint, same as `signature-showcase` does:

```tsx
const MODEL_SIZE_DESKTOP = 560;
const MODEL_SIZE_MOBILE = 224;
```

FOV/camera-distance/camera-height are still reasonable panel fields (they're pure camera framing, independent of layout math) — just remember they need `CameraSync` (above) to actually apply live, and that camera distance sets the zoom range's floor/ceiling too.

**Per-item camera controls (one FOV/distance/height set per dish, instead of one shared set): don't, by default.** Most people editing this panel won't know what "field of view" means, and multiplying that by N items turns a skippable technical control into a mandatory one per item. Reach for a shared set first; only reconsider if a real, confirmed scale mismatch across items (next section) can't be solved any other way.

### Per-model scale mismatches — real, confirmed, and how it actually got fixed

Dish/item GLBs pulled from a shared asset pool are frequently independently-authored, with no shared scale convention enforced across them. This is not hypothetical — confirmed directly on a real set: one item's model measured roughly **4x smaller**, and another **7x smaller**, than a third item's, all rendered through the exact same fixed camera/FOV. The tiny ones looked lost in the middle of an otherwise-empty circle; the correctly-sized one looked fine. Two things worth knowing from how this actually got resolved:

**What was tried first and failed: auto-fitting the camera/model to each GLB's own bounding box.** The theoretically "correct" fix — compute `Box3().setFromObject(scene)` after load, normalize scale and re-center so every model fills a consistent fraction of the frame regardless of its native scale — was implemented and immediately produced a badly broken render (one model rendered as a wildly overscaled, clipping close-up, filling and overflowing the circle). It was reverted rather than debugged live, on explicit instruction, and not re-attempted blindly. If picking this back up: dump the computed box size/scale/offset per model and sanity-check those NUMBERS before trusting the render, and verify the fix against every affected item individually — don't assume a formula that looks right on paper will hold for every GLB in the set. This is a real, open item for a future pass, not a solved one.

**What actually worked: manually finding a size-matched replacement, per affected item, verified two ways before shipping.**

1. Compute each GLB's own effective world-space size — but get the bounding-box math right the first time. An early pass here grabbed *every* `VEC3`-typed accessor, which also matches `NORMAL` attributes (also `VEC3`, typically in the `[-1,1]` range) — not just `POSITION` — producing a meaningless combined box. That flawed version even predicted two items were similarly sized when one rendered fine and the other rendered clearly too small; it could not be trusted. The corrected version matches `POSITION` per-primitive explicitly, and folds in each node's own `scale`/`translation` (a raw mesh-local bbox means nothing without the node transform stacked on top):

   ```python
   import struct, json

   def parse(path):
       with open(path, "rb") as f:
           data = f.read()
       offset = 12
       chunk_json = None
       while offset < len(data):
           length, ctype = struct.unpack_from("<II", data, offset)
           chunk = data[offset + 8 : offset + 8 + length]
           if ctype == 0x4E4F534A:  # 'JSON'
               chunk_json = json.loads(chunk)
               break
           offset += 8 + length
       return chunk_json

   def max_world_dim(path):
       j = parse(path)
       accessors, meshes, nodes = j["accessors"], j.get("meshes", []), j.get("nodes", [])
       mesh_bbox = {}
       for mi, m in enumerate(meshes):
           mins, maxs = [], []
           for p in m["primitives"]:
               pos_idx = p["attributes"].get("POSITION")  # ONLY POSITION — not every VEC3 accessor
               if pos_idx is None: continue
               a = accessors[pos_idx]
               mins.append(a["min"]); maxs.append(a["max"])
           if mins:
               mn = [min(v[i] for v in mins) for i in range(3)]
               mx = [max(v[i] for v in maxs) for i in range(3)]
               mesh_bbox[mi] = (mn, mx)
       best = 0
       for n in nodes:
           if "mesh" not in n or n["mesh"] not in mesh_bbox: continue
           mn, mx = mesh_bbox[n["mesh"]]
           scale = n.get("scale", [1, 1, 1])  # the node's own transform matters — a raw mesh bbox alone doesn't
           size_world = [(mx[i] - mn[i]) * scale[i] for i in range(3)]
           best = max(best, max(size_world))
       return best
   ```

   Run this against the known-good item (the one that already renders correctly) to get a target number, then against every candidate replacement, and pick the closest match.

2. **Trust the live render over the math, always.** Even the corrected script is a proxy, not ground truth — verify the fix by actually loading the replacement in the block and screenshotting it, the same way the original mismatch was confirmed, not by assuming a close bounding-box number guarantees a good-looking result.

3. **GLB filenames in a shared asset pool are not reliable content labels.** Two separate replacements picked purely for size, from files named after completely different dishes, turned out — on actually extracting and viewing their embedded textures (see below) — to visually depict something else entirely, in one case a much better thematic fit than the file it replaced. Never pick a replacement (or trust an existing entry) by filename alone; extract and view the actual baseColorTexture first.

4. When swapping a model, update its accompanying `modelAlt` (or equivalent a11y description) too — it's describing the 3D model itself, and leaving old text in place after a swap actively misleads screen-reader users about what's now rendered, independent of whatever the item's display name/price still say.

### Ambient glow / blur — a real pitfall, not just a style nit

A blurred duplicate of the same photo shown sharp, placed behind it as an ambient "glow," has two failure modes worth knowing before reaching for it:

1. **`filter: blur()` is not clipped to its own element's box.** It paints outside those bounds by roughly the blur radius unless a parent has `overflow: hidden`. Combined with a source photo that has real, busy content right up to its own crop edges (not a clean vignette fading to a flat color), the blur bleeds outward asymmetrically wherever that edge content sits — producing a visible, disconnected-looking smudge in one direction, not an even halo.
2. **A full-bleed close-up source photo blurs into a flat, characterless blob**, regardless of opacity — there's no background left in the photo for the blur to fade into. This looked, on screen, exactly like "the blur effect isn't working," when the actual cause was the source photo's own composition, not the CSS.

If a per-item photo can't be guaranteed to have a clean, uncropped vignette around the subject (most real stock/product photography won't), it's entirely reasonable to just not build this effect at all — `signature-showcase` shipped without it after this cost multiple rounds of "fix the blur" that were actually "the source photo was never going to blur well." A plain, un-blurred fallback photo behind the model is a perfectly good default; don't reach for an ambient-glow effect unless there's a specific design reason to and confirmed-suitable source photos to back it.

### Verifying a GLB actually has the textures/materials you think it does

Don't assume a "flat/untextured-looking" render means the GLB itself lacks textures — check directly. A `.glb` is a 12-byte header + a JSON chunk (scene/material/texture graph) + a binary buffer chunk (geometry + embedded images):

```python
import struct, json

with open("model.glb", "rb") as f:
    data = f.read()

offset = 12
chunk_json, bin_chunk = None, None
while offset < len(data):
    length, ctype = struct.unpack_from("<II", data, offset)
    chunk = data[offset + 8 : offset + 8 + length]
    if ctype == 0x4E4F534A:      # 'JSON'
        chunk_json = json.loads(chunk)
    elif ctype == 0x004E4942:    # 'BIN\0'
        bin_chunk = chunk
    offset += 8 + length

print(chunk_json["materials"])   # baseColorFactor, baseColorTexture index, etc.
print(chunk_json["images"])      # embedded (bufferView-based) vs external (uri-based)
print(chunk_json.get("extensionsUsed"))  # Draco/KTX2/meshopt compression, if any
```

Extract an embedded texture's raw bytes via its `bufferView` offset/length into `bin_chunk`, write it to a `.jpg`/`.png`, and view it with the `Read` tool — this is how "the GLB has a real, detailed texture, the render pipeline just isn't applying it" got distinguished from "the source asset genuinely has no color texture," which are two completely different bugs with different fixes.

### Testing interaction (drag/zoom/camera) via Playwright — through the sandboxed iframe

The preview nests up to two iframes: `preview.html?...` (the device-size simulator, real origin) wrapping the sandboxed `IframeRuntime` iframe (opaque `"null"` origin) for any block on this pattern. Coordinate-based `page.mouse` clicks are unreliable here — the preview renders at an arbitrary zoom percentage (e.g. "42%"), and it's easy to click the wrong thing entirely. Two more reliable approaches:

```js
// Find the right frame:
const frames = page.frames();
const sandboxed = frames.find(f => f.url() === '');               // iframe-tier blocks (Backend v2 / Frontend)
const simulator = frames.find(f => f.url().includes('preview.html')); // Old (Vite) mode has no sandboxed iframe at all

// Dispatch synthetic events directly on the canvas — bypasses coordinate/zoom
// ambiguity entirely, and works whether or not real OS-level mouse input
// would correctly hit-test through the nested iframes:
await sandboxed.evaluate(() => {
  const canvas = document.querySelector('canvas');
  const r = canvas.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  canvas.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 1, clientX: cx, clientY: cy, bubbles: true }));
  canvas.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, clientX: cx + 150, clientY: cy, bubbles: true }));
  canvas.dispatchEvent(new PointerEvent('pointerup', { pointerId: 1, clientX: cx + 150, clientY: cy, bubbles: true }));
});
```

To confirm auto-rotate actually stopped after a drag (not just "the drag did something"), take two screenshots ~1.5–2s apart afterward — identical frames confirm the rotation loop genuinely halted, since a residual auto-rotate would keep visibly advancing between them.

To confirm a wheel-zoom doesn't leak scroll to the page, dispatch a real `WheelEvent` (not a synthetic call to your own handler) on the canvas and check `window.scrollY` before/after — but note a page that has nothing to scroll will report `0` either way, so also confirm visually (via screenshot) that the model actually changed size, not just that the page didn't move.

---

## Known GLB asset URLs (Saffron House set)

Reusable across any block/page needing a placeholder dish model — dish name → GLB URL:

fusilli-primavera
  https://d3up8s2tpu73rz.cloudfront.net/69902d35f9ab6dc497ac5d00/input.glb

  spaghetti-oceano
  https://d3up8s2tpu73rz.cloudfront.net/69902d75f9ab6dc497ac5d0a/input.glb

  spaghetti-aglio-e-olio
  https://d3up8s2tpu73rz.cloudfront.net/69902d9af9ab6dc497ac5d14/input.glb

  risotto-di-mare
  https://d3up8s2tpu73rz.cloudfront.net/69902dcff9ab6dc497ac5d22/input.glb

  risotto-alla-zucca
  https://d3up8s2tpu73rz.cloudfront.net/69902dfbf9ab6dc497ac5d30/input.glb

  pistachio-cake
  https://d3up8s2tpu73rz.cloudfront.net/69a69144d54f82dfb96dd54d/input.glb

  plain-mojito
  https://d3up8s2tpu73rz.cloudfront.net/69a69164d54f82dfb96dd557/input.glb

  strawberry-mojito
  https://d3up8s2tpu73rz.cloudfront.net/69a691add54f82dfb96dd563/input.glb

  raspberry-mojito
  https://d3up8s2tpu73rz.cloudfront.net/69a691d6d54f82dfb96dd56d/input.glb

  chicken-caesar-salad
  https://d3up8s2tpu73rz.cloudfront.net/69bbbd2e55d67528261dfd36/input.glb

  green-apple-mojitos
  https://d3up8s2tpu73rz.cloudfront.net/69bbbd5355d67528261dfd45/input.glb

  strawberry-mojitos
  https://d3up8s2tpu73rz.cloudfront.net/69bbbd7655d67528261dfd60/input.glb

  spaghetti-pesto
  https://d3up8s2tpu73rz.cloudfront.net/69bbbdaa55d67528261dfd8b/input.glb

  passion-fruit-mojitos
  https://d3up8s2tpu73rz.cloudfront.net/69bbbdd055d67528261dfd9a/input.glb

  grilled-chicken-balsamic-reduction
  https://d3up8s2tpu73rz.cloudfront.net/69bbbdfa55d67528261dfdab/input.glb

  bruschetta-funghi
  https://d3up8s2tpu73rz.cloudfront.net/69bbbe8455d67528261dfdd6/input.glb

  spaghetti-frutti-di-mare
  https://d3up8s2tpu73rz.cloudfront.net/69bbbeda55d67528261dfdea/input.glb

  fruit-lemonade
  https://d3up8s2tpu73rz.cloudfront.net/69bbbf0955d67528261dfdfb/input.glb

  garlic-bread
  https://d3up8s2tpu73rz.cloudfront.net/69bbbf2f55d67528261dfe05/input.glb

  garlic-bread-with-cheese
  https://d3up8s2tpu73rz.cloudfront.net/69bbbf5455d67528261dfe15/input.glb

  bruschetta-rosalina
  https://d3up8s2tpu73rz.cloudfront.net/69bbbf8455d67528261dfe25/input.glb

  bruschetta-contadina
  https://d3up8s2tpu73rz.cloudfront.net/69bbbfd455d67528261dfe35/input.glb (edited)
