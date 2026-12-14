---
name: block-checklist
description: "The definition of done for a block in this repo. Use it whenever you create, convert, scaffold or change a block — a library block under src/projects/universal/blocks/<category>/<name>/ or a tenant working copy under src/projects/tenents/blocks/ — before you call the block done, and whenever you are asked to verify or audit a block. Runs the automated checks, then the full checklist (runtime contract, responsive, semantic HTML, images, schema/panel/meta files, readability), fixes what fails, and reports."
---

# Block checklist

Every block is finished the same way, whoever builds it and whichever command
built it. `docs/block-standards.md` holds the rules; this is the procedure
that checks a block against them. Every command that builds or changes a
block ends here, and `/verify-block` runs it on demand.

**How much of it to run**

- **A new, converted or scaffolded block, or a layout change:** every step and
  every section below.
- **A small edit to an existing block** (copy, a default, one style, one
  field): steps 3 and 6 in full, plus the sections of step 4 the edit
  touches and the cross-file check.

A Stop hook (`scripts/block-checklist-hook.ts`) runs the automated part
(step 3) on every library block with uncommitted changes when you try to
finish, and sends you back if it fails. It cannot read code, so it does not
replace steps 4 and 5.

---

## 1. Resolve the block

- `category/name` or `universal:category/name` →
  `src/projects/universal/blocks/<category>/<name>/`
- `tenents:category/name` → `src/projects/tenents/blocks/<category>/<name>/`
  (a gitignored working copy; its code lives on Olivv)

**Placement** (library blocks only, `docs/block-standards.md` §1):

- The parent folder is one of Olivv's category slugs (`header footer
side-menu hero features about testimonials pricing cta contact faq
gallery menu navigation content misc table-booking events ordering
opening-hours system loader`), chosen by what the block does. `system` is
  only for the mandatory system pages (status and legal); `loader` only for
  site loading screens, which follow their own contract
  (`docs/block-standards.md` §7: CSS-only in `styles.css`, a decorative
  `<div aria-hidden>` root with no background, the `.olv-name-fallback` /
  `data-logo-failed` fallback, no colour words in CSS). Where §7 and step 4
  below disagree, §7 wins for a loader block. A folder named after a
  restaurant, client or template is a violation: report it and suggest the
  category, but don't move a block yourself. Moving changes `meta.yaml`
  `category` and `registry.category`, and re-keys `taxonomy.ts`,
  `subcategories.ts` and `registry-mirror/*/local.json`.
- The leaf folder is the block's registry name. **Never rename it** if the
  block has been pushed (`registry-mirror/<env>/local.json` has its key).
  Olivv identifies blocks by name, and `blocks:push` refuses the rename
  (`nameGuard`).
- `meta.yaml` has a `registry:` section: `category` matching the folder,
  `description`, `businessTags`; optional `subCategory`, `industries`,
  `aiEligible` (`docs/block-standards.md` §1). If it's missing, write it
  with `/upload-block`.

Confirm all 6 files exist: `component.tsx`, `schema.ts`, `styles.css`,
`data.ts`, `meta.yaml`, `panel.yaml`. If one is missing, the block is
incomplete: create it (a new block) or report it (an existing one).

## 2. Read all 6 files

Read every file in full before running any check.

## 3. Run the automated checks

Library block:

```bash
bun run blocks:lint-tokens <category>/<name> --fix        # mechanical fixes; syncs theme.required
bun run blocks:lint-tokens <category>/<name> --warnings   # must report 0 errors
bun run blocks:generate && bun run blocks:check
bun run blocks:check-subcategories                        # only if registry.subCategory is set
bun run scripts/check-taxonomy.ts                         # only problems about this block matter (the file has a known backlog)
bun test ./scripts                                        # layout, names, registry fields
```

Tenant working copy (the token rules and the layout tests cover the library
only, so apply the token rules in step 4 by reading; on a tenant copy the
lint runs just `overlay-wrapper`, as an error):

```bash
bun run blocks:generate
pnpm exec tsc -b --noEmit 2>&1 | grep "tenents/blocks/<category>/<name>"   # no output = clean
bun run blocks:lint-tokens tenents:<category>/<name>                      # 0 errors (overlay-wrapper)
```

**Fix every lint error** (`--fix` handles retired token names,
`theme.required` drift and `themeToken` fields with a prop path). The rest
by hand:

- a literal colour or font → `var(--token, <the literal>)`, picking the
  token by role (`docs/block-standards.md` §3, "How to choose tokens");
- a `var(--contract-token)` with no fallback → add the design value;
- a font `@import` / `<link>` / `@font-face` → remove it (the site
  typography loads fonts) and use `var(--font-display, …)` /
  `var(--font-body, …)`;
- a colour prop defaulting to a hex → default `''`, fall back to a token in
  the component, `widget: color` in `panel.yaml` with a help line naming the
  token;
- a block-defined variable named like a theme token → rename it `--blk-*`;
- a value that genuinely can't be a CSS variable (canvas, WebGL, three.js,
  colour maths in JS) → `// token-lint-ignore: <reason>`.

Re-run until the lint reports **0 errors**.

**Then check readability by reading.** The `pairing` warnings point at
likely problems, but read every place text is drawn over a background
yourself. Text must use the foreground paired with its surface (table in
`docs/block-standards.md` §3):

- text on `--surface-secondary` / `-tertiary` / `-muted` /
  `-card-transparent`, a `--button-*` or a `--state-*` uses only that
  surface's own `-foreground`;
- text on `--brand-primary` / `--brand-secondary` uses
  `--button-primary-foreground` / `--button-secondary-foreground` (or
  `--text-inverse` for large display text);
- a token background next to a literal text colour (or the reverse) is a
  violation even when lint passes;
- text over a photo or video has a `--overlay` scrim and uses
  `--text-inverse`;
- no body text below 0.7 opacity; use `--text-muted`.

## 4. Go through the checklist

Record each failure with the file, the offending line or value, and the fix.

### component.tsx — runtime contract

- [ ] Signature is `(rawProps: unknown)` and `propsSchema.parse(rawProps)` is called.
- [ ] `import { propsSchema } from './schema'` is fine (the push strips relative imports). No other relative import outside the block folder.
- [ ] Imports only from: `react`, `@foodo/blocks-runtime`, `zod`, `gsap` (+ `gsap/ScrollTrigger` etc.), `lenis`, `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion` / `motion`. Not `lucide-react` (inline the SVG), not `next/*`. Prefer CSS or GSAP for motion; a block that uses `framer-motion` should be checked in the Olivv lab (step 7).
- [ ] No `import './styles.css'`.
- [ ] No `console.log` (only `console.error`).
- [ ] Any animation respects reduced motion (`useReducedMotion()` or `@media (prefers-reduced-motion: reduce)`), and the reduced path still shows all content.
- [ ] `useHost()` primitives (`Link`, `Button`, `Image`) for links, buttons and the primary image, with the native tag only as the fallback when the primitive is `null`.
- [ ] Footer / contact / header data (name, phone, address) read through `useSiteConfig()` with `fallback*` props.
- [ ] No `window.addEventListener('scroll', …)`: use `onScroll` / `observeScrollProgress` / `onFrame` from `@foodo/blocks-runtime`, or GSAP ScrollTrigger with `scroller: getScrollContainer()`.
- [ ] Every `useEffect` that subscribes returns its cleanup.
- [ ] No `position: fixed` unless the block is an overlay with `render.overlay: true` in `meta.yaml` (fixed resolves against the viewport, not the editor's scroll container).
- [ ] An overlay block (header, floating button, popup: `render.overlay: true`) lifts its own wrapper with `.foodo-block:not(.foodo-block--overlay):has(.<root class>){position:relative;z-index:var(--z-sticky,1100)}`. Olivv's editor never lifts a tenant copy's wrapper, so without it the header is invisible in the editor but shows once published (lint: `overlay-wrapper`; `docs/block-standards.md` §4).
- [ ] A header used on pages with no photo under it (Olivv's `/order`, `/table-booking`, `/giftcard`) has a setting that makes the bar solid and starts the page below it there, so it doesn't sit see-through over the app.
- [ ] No Tailwind class assembled from a prop at runtime (`` `grid-cols-${n}` ``): the static compile can't see it. Use an inline `<style>` or a style object.

### component.tsx — forms (block-standards §6)

Only for a block with a `<form`.

- [ ] A form that messages the restaurant (contact, enquiry, application) follows the **site-form-block** skill (`.claude/skills/site-form-block/SKILL.md`) in full: namespace-read `submitSiteForm`, `renderedAt`, payload rules, the four states with copy props, live region, labels.
- [ ] It sends through Olivv only: `submitSiteForm` is its one network call. No endpoint / action URL prop (`formEndpoint`, `actionUrl`, `formAction`; a pushed block removes it), no `fetch()`, no `FormData`, no file inputs, no navigation or `mailto:` on submit.
- [ ] Off a published site the `previewMessage` notice shows (no request), naming `(useSiteConfig().email ?? '').trim() || 'your Olivv account email'`, never the block's display / fallback email. The error state shows `errorMessage`, then `errorEmailHint` with the restaurant's email as a `mailto:` link when both are non-empty.
- [ ] It declares every prop in the skill's **Required props** table (§6), in `schema.ts` and `panel.yaml` with the same default: `submitLabel`, `sendingLabel`, `successMessage` (or its own success copy, listed in the guard's `SUCCESS_COPY`), `errorMessage`, `errorEmailHint`, `previewMessage`, plus a label prop per input. `errorEmailHint` keeps exactly that name: the editor's "Messages from this form go to …" card looks for it.
- [ ] Panel: no Submission / endpoint group; the first field of the form-copy group, `previewMessage` and `errorEmailHint` carry the skill's exact help texts.
- [ ] Any other form (newsletter, booking, search) is listed in `NOT_MESSAGE_FORMS` in `scripts/tests/site-forms.test.ts` with the reason.

### component.tsx — responsive (block-standards §4)

- [ ] Layout breakpoints respond to the **container**, not the window: `container-type: inline-size` on the block root (or Tailwind's `@container` class) with `@container (…)` rules or Tailwind container variants (`@3xl:`, `@5xl:`). The Olivv editor canvas resizes the container, so viewport `@media` queries and `sm:`/`md:`/`lg:` don't respond there.
- [ ] Older blocks that still use viewport `@media` are a known backlog: convert them when you're already changing the layout, otherwise report it rather than rewriting a working block.
- [ ] Mobile layout is intentional at 375px wide; touch targets at least 44px.

Styling can live in Tailwind bracket classes, style objects or an inline
`<style>` string. All three are fine as long as every colour and font is a
token with a fallback.

### component.tsx — semantic HTML

- [ ] Root is `<section>` (content, hero, CTA, gallery, testimonials…), `<footer>` (footer) or `<header>` (header), not a bare `<div>`.
- [ ] Navigation uses `<nav>` with `aria-label`.
- [ ] Only a hero / above-the-fold block uses `<h1>`, and only one; sections use `<h2>`, sub-headings `<h3>`, no skipped levels.
- [ ] Lists of items use `<ul>`/`<li>`.
- [ ] Actions are `<button>`, navigation is `<a>`.
- [ ] Decorative images: `aria-hidden="true"` and `alt=""`.

### component.tsx — images (Core Web Vitals; details in `foodo-docs/block-build/image-rules.md`)

- [ ] Every `<img>` has explicit `width` and `height`.
- [ ] The above-the-fold / LCP image: `loading="eager"` and `fetchPriority="high"`, never `loading="lazy"`.
- [ ] Below-the-fold images: `loading="lazy"` and `decoding="async"`.
- [ ] Every `<img>` has a `sizes` matching its display width (`100vw`, `(max-width: 768px) 100vw, 50vw`, `(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw`).

### schema.ts

- [ ] Export is named exactly `propsSchema`; only imports `zod`.
- [ ] No props named `siteName`, `phoneNumber`, `restaurantType`, `location` or `hostname` (they shadow `useSiteConfig()`); use `fallback*` names.
- [ ] Colour props default to `''` (block-standards §3 rule 4).
- [ ] Field names follow `src/projects/universal/field-vocabulary.ts` (`bun run blocks:normalize --dry-run` reports retired names).

### styles.css

- [ ] May be empty. No font `@import` / `@font-face`, no global selectors (`body`, `*`, `html`), no `position: fixed`.
- [ ] Same token rules as `component.tsx`. `@container` and `@media (prefers-reduced-motion: reduce)` are fine.

### data.ts

- [ ] Exactly `export default {};` (block-standards §4). The registry ignores it and the push sends it empty. A block never fetches data itself.

### meta.yaml

- [ ] `category` equals the folder; `name` equals the leaf folder.
- [ ] `id` is present and equals `panel.yaml` `blockId`. The backend ignores it, so don't churn an existing id; a new library block uses `blk_<category>_<name_with_underscores>`, a new `tenents` block `blk_` + a fresh 26-character ULID.
- [ ] `theme.required` lists exactly the contract colour and typography tokens the block uses, without the `--` (lint's `theme-required` rule; `--fix` syncs it). No `--blk-*` names there.
- [ ] `render.overlay: true` for fixed or sticky blocks.
- [ ] `preview.layout` is `constrained` or `natural`; `perf.lazy` is `'above-fold'`, `'below-fold'` or `'never'`.
- [ ] `registry:` section present (library blocks; step 1).

### panel.yaml

- [ ] `blockId` matches `meta.yaml` `id`.
- [ ] Every `propsSchema` field appears with the same `path` and the same `default`. **Array defaults match `schema.ts` item for item**: Olivv's live preview renders `panel.yaml`'s default, so a shorter copy ships short.
- [ ] Every `z.array()` uses `widget: array` with `itemFields:` and a populated `default:`.
- [ ] Defaults are real content: no empty strings for text that should render, no `"Example"`.
- [ ] Colour props use `widget: color`, `default: ''`, and a `help:` naming the token they fall back to.
- [ ] `widget: themeToken` only on `--token` paths (they write the instance's `styleOverrides`); `tokenKind` set; the default mirrors the component's fallback.
- [ ] Media defaults are a full external URL or a local `/assets/…` path whose file exists under `public/assets/`. **`/assets/…` is correct; don't "fix" it to a hosted URL.** The push hosts each file per env and rewrites the path in the payload. A missing file is a violation.
- [ ] No registry bucket URL hard-coded (`https://olivv-backend-assets-….s3…`, `https://foodo-one-dev-….s3…`). If the file exists under `public/assets/`, swap the URL back to that `/assets/…` path; otherwise report it.
- [ ] Every `imagePicker` is followed by an alt-text field and has a `help:` with the size target.

### Cross-file

- [ ] `propsSchema` keys == `panel.yaml` paths (plus `--token` paths); defaults identical, scalar and array.

## 5. Fix every violation

Edit the files to fix what steps 3 and 4 found. Don't ask for confirmation;
fix and move on. The exceptions are placement (folder moves and renames) and
anything that changes what the block looks like under its own design: report
those instead.

## 6. Re-run the automated checks

Run step 3 again until it is clean: lint 0 errors, `blocks:check` passing,
tests passing. A block is not done while any of them fails.

## 7. Report

List every violation found and fixed:

```
FIXED  component.tsx   text-literal: #f4e9d8 on the heading → var(--text-primary, #f4e9d8)
FIXED  component.tsx   pairing: --text-primary on --surface-secondary → --surface-secondary-foreground
FIXED  data.ts         seed data → export default {};
FIXED  panel.yaml      accentColor default '#c9a227' → '' (falls back to --brand-accent)
FIXED  meta.yaml       theme.required synced (lint --fix)
REPORT placement       blocks/<old-folder>/x is not a category folder → suggest features/x
```

If there were no violations: `✓ Block checklist passed (lint-tokens 0 errors, blocks:check, tests).`

Then point at the checks that need a browser or the registry (suggest, don't
run):

- **Under two themes:** render it on a template page (`/template/<site>`)
  and flip the palette switch to a light and a dark reference palette.
- **In Olivv's real editor:** with `bun run dev`, open
  `http://localhost:5175/lab.html?env=staging&block=<category>/<name>`, or
  `bun run lab:smoke <category>/<name>` for a headless pass
  (`docs/olivv-lab.md`).
- **What the registry holds** (after a push, read-only):
  `bun run blocks:verify-prod <category>/<name> --env staging|production`.
