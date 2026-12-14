---
description: "Convert an existing Next.js / React section component into a block in the universal library, then run the block checklist on it"
argument-hint: "<path to the component> [category/name]"
---

# /convert-block

Convert a Next.js / React section component into a block in the universal
library and register it in the block builder.

Rules for every block: `docs/block-standards.md` (layout and naming §1,
tokens and readability §3, files and responsive §4). The block is done when
it passes the block checklist (`.claude/skills/block-checklist/SKILL.md`).
This command adds only what's specific to converting existing code. Older chapters in
`foodo-docs/block-build/` are background; where they disagree with
block-standards.md, block-standards.md wins.

---

## Called from `/build-template` or `/convert-site`

- Skip Step 2's questions.
- The target is `src/projects/universal/blocks/<category>/<name>/`, given by
  the caller.
- Where it's shown (a template page) is the caller's job; skip Step 6.
- Images follow the caller's asset strategy (hosted site, Pexels, or files
  copied under `public/assets/`).

---

## What you receive

A React / Next.js component. Map what it uses:

| Source                                       | Block                                                                           |
| -------------------------------------------- | ------------------------------------------------------------------------------- |
| `next/image`                                 | `useHost().Image` with an `<img>` fallback                                      |
| `next/link`                                  | `useHost().Link` with an `<a>` fallback                                         |
| `<Button>`, `<button>`                       | `useHost().Button` with a `<button>` fallback                                   |
| `lucide-react` / icon components             | inline SVG (or `useHost().Icon`)                                                |
| GSAP                                         | keep GSAP (`gsap`, `gsap/ScrollTrigger`), with `scroller: getScrollContainer()` |
| Framer Motion                                | allowed; CSS or GSAP is preferred where it's a simple entrance or hover         |
| hard-coded copy, image srcs, booleans, lists | `propsSchema` fields                                                            |
| hard-coded colours and fonts                 | `var(--token, <the original value>)` (Step 3)                                   |
| `sm:` / `md:` / `lg:` classes                | container variants (`@3xl:` ≈ `md:`, `@5xl:` ≈ `lg:`) or `@container` rules     |
| data fetching                                | not in a block: the content becomes props (blocks are pure render)              |

---

## Step 1. Analyse

- **Reuse first.** Search `src/projects/universal/taxonomy.ts` and the
  target category folder's generated `README.md` (labels, descriptions,
  templates). If a
  block with the same content model exists, propose using it (or a new
  `layout` on it) before converting a new one.
- **Category**: the Olivv category slug for what the section does
  (`header footer side-menu hero features about testimonials pricing cta
contact faq gallery menu navigation content misc table-booking events
ordering opening-hours`).
- **Name**: the registry name, kebab-case, globally unique and permanent
  once pushed; prefix a generic one with its origin. Check:
  `ls -d src/projects/universal/blocks/*/<name>` and
  `grep -l "\"name\": \"<name>\"" registry-mirror/*/blocks.json`.
- **Schema fields**: one per hard-coded string, src, boolean or list, named
  from `field-vocabulary.ts` and sibling blocks.
- **Tokens**: every colour and font in the source, and the role each plays.
- **Restaurant specific?** Decides `registry.industries` in meta.yaml.

## Step 2. Confirm the target (standalone only)

One `AskUserQuestion` call:

- **Target**: `src/projects/universal/blocks/<category>/<name>/`
  (Recommended), or another category/name.
- **Images**: is the source site deployed? (yes → its base URL for image
  defaults or for downloading files into `public/assets/`; no → Pexels).
- **Show it on**: a template page (`templates/<site>/template.json`), a
  showcase page (`pages/showcase.config.json`, `heroes`, `headers`,
  `footers`, `animations`, `whats-on`), or nowhere.

---

## Step 3. Write the 6 files

Start from `/scaffold-block`'s skeleton and port the markup.

### component.tsx

- `(rawProps: unknown)` → `propsSchema.parse(rawProps)`.
  `import { propsSchema } from './schema'` is fine: the push strips relative
  imports. No `import './styles.css'`.
- Host primitives as in the table above, always guarded (they can be `null`
  in some preview surfaces):

  ```tsx
  const { Link } = useHost();
  const cta = Link ? (
    <Link href={props.ctaHref}>{props.ctaLabel}</Link>
  ) : (
    <a href={props.ctaHref}>{props.ctaLabel}</a>
  );
  ```

  `HostLink` takes no inline `style`: pass colours as `--blk-*` variables on a
  wrapper.

- **Colours and fonts**: every literal becomes `var(--token, <original
value>)`, the token picked by role (block-standards §3, "How to choose
  tokens"). Keeping the original as the fallback means the block looks
  exactly like the source with no theme. Keep the source's Tailwind if it
  helps (`bg-[var(--surface-card,#ffffff)]`) or move styling to an inline
  `<style>` or style objects; any is fine with tokens and fallbacks.
  Text uses the foreground paired with its surface; text over images gets a
  `--overlay` scrim and `--text-inverse`.
- **Fonts**: `var(--font-display, '<source font>', <generic>)` /
  `var(--font-body, …)`. Remove `next/font`, `@import` and `<link>` font
  loading: the site typography loads fonts.
- **Responsive**: `container-type: inline-size` on the root (Tailwind:
  `@container`), then `@container` rules or `@3xl:`-style variants. Never
  viewport breakpoints.
- **Site data**: header, footer, contact and about blocks read
  `siteName`, `location`, `phoneNumber`, `restaurantType`, `hostname` from
  `useSiteConfig()`, each with a `fallback*` prop
  (`phoneNumber || props.fallbackPhone`). Never a prop with one of those
  five names.
- **Scroll**: never `window.addEventListener('scroll', …)`; use `onScroll` /
  `observeScrollProgress` / `onFrame` from `@foodo/blocks-runtime`, or GSAP
  ScrollTrigger with `scroller: getScrollContainer()`. Return every cleanup
  from `useEffect`. Keep per-frame callbacks free of layout reads (cache
  measurements in a resize observer).
- **Motion**: respect reduced motion. With `useReducedMotion()`, render the
  static version when it's true; never hide content
  (`motion-reduce:hidden` removes it for those users).
- No `position: fixed` unless the block is an overlay (`render.overlay: true`).

### schema.ts

```ts
import { z } from 'zod';

export const propsSchema = z.object({
  heading: z.string().default('<the source copy>'),
  imageSrc: z.string().default('/assets/universal/<category>/<name>/hero.webp'),
  showBadge: z.boolean().default(true),
  items: z.array(z.object({ label: z.string(), href: z.string() })).default([
    { label: 'Menu', href: '/menu' },
  ]),
  accentColor: z.string().default(''),   // colour props default to '' and fall back to a token
});

export type T<Pascal>Props = z.infer<typeof propsSchema>;
```

**Media defaults**: copy the source's files into
`public/assets/universal/<category>/<name>/` and reference them as
`/assets/…` (the push hosts them per env and rewrites the path), or use a
full external URL (a deployed site's absolute URL, a CDN URL, Pexels).
Never a bare relative path like `/images/hero.webp` that only exists on the
source site, and never a registry bucket URL.

### styles.css

A comment by default. Only for pseudo-element content, complex keyframes or
third-party overrides; same token rules, no global selectors, no fonts.

### data.ts

`export default {};` Blocks don't fetch data; anything the source loaded
becomes props with real defaults.

### meta.yaml

As in the skeleton: `category` and `name` equal the folders, `type: block`
(`chrome` for header/footer), `perf.lazy: 'above-fold'` for heroes and
`'below-fold'` otherwise, `render.overlay: true` for fixed or sticky blocks,
`theme.required` synced by `blocks:lint-tokens --fix`.

### panel.yaml

- One widget per field, with the **same default as `schema.ts`** (arrays item
  for item: Olivv's preview renders `panel.yaml`'s default).
- `text` / `textarea` / `toggle` / `slider` / `segmented` (enums) /
  `imagePicker` (followed by an alt field, with a size `help:` from
  `foodo-docs/block-build/image-rules.md`) / `array` with `itemFields:` for
  every `z.array` (never a JSON textarea).
- Colour props: `widget: color`, `default: ''`, help naming the token they
  fall back to.
- `widget: themeToken` only on `--token` paths (it writes the instance's
  `styleOverrides`), with `tokenKind` and a default mirroring the fallback.

---

## Step 4. Register

- Taxonomy: add or flip `{ id: '<category>/<name>', model: '…', status: 'built' }`
  in `src/projects/universal/taxonomy.ts`.
- Registry fields: a `registry:` section in the block's `meta.yaml`
  (`docs/block-standards.md` §1), with `industries: [restaurants]` only when
  the block is restaurant specific (`/upload-block` finishes description and
  tags).

## Step 5. Run the block checklist

Run the block checklist (`.claude/skills/block-checklist/SKILL.md`) on
`<category>/<name>`, every step and every section, and fix what it finds.
For a conversion, pay particular attention to the readability pairs and to
the 375px layout: readable, 44px touch targets, intentional rather than a
squeezed desktop (see "Mobile-first patterns" below).

## Step 6. Show it (if chosen)

- Template page: append `{ "block": "<name>", "props": { … } }` to that page
  in `template.json`, then `bun run templates:check <site>`.
- Showcase page: append
  `{ "id": "universal:<category>/<name>", "props": { …schema defaults… } }`
  to the page config, keeping its `theme` and existing entries. Skip if an
  entry with that id is already there.

## Step 7. Report

- Files created.
- Fields extracted; host primitives that replaced native elements.
- Colours and fonts → tokens (and any role that was a judgement call).
- Motion approach.
- Where it was shown, if anywhere.
- The block checklist report (step 7 of the skill).

---

## Mobile-first patterns (for desktop-only sources)

Don't shrink the desktop layout; redesign it:

| Desktop                         | Mobile default                           |
| ------------------------------- | ---------------------------------------- |
| Multi-column grid               | single column                            |
| Text beside image               | image full width on top, text below      |
| Horizontal nav links            | behind a menu button, or stacked         |
| Huge display heading            | smaller but still bold, `clamp()`        |
| Decorative overlapping elements | hidden below the desktop container width |
| Stats row                       | two columns                              |
| Horizontal card row             | stack, or horizontal scroll              |
| Wide fixed padding              | tighter padding                          |

If the source does have responsive classes, keep its breakpoints but express
them as container queries.

---

## Hard rules

- Only write under `src/projects/universal/blocks/<olivv-category>/<name>/`
  (plus taxonomy and the chosen page).
- Schema export is named `propsSchema`; `component.tsx` takes
  `(rawProps: unknown)`.
- Every colour and font is `var(--token, <original value>)`; every contract
  token has a fallback; text uses its surface's paired foreground.
- No font loading inside the block.
- Container queries, never viewport breakpoints.
- `data.ts` is `export default {};`.
- Every `z.array` uses `widget: array` with a real default.
- Never create files beyond the 6 block files.
- The block passes the block checklist before it is reported as done.
