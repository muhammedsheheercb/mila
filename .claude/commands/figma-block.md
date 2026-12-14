---
description: "Turn a design (Figma frames via the Figma MCP, screenshots, asset files or written notes, in any combination) into a block in the universal library: a new block, or a new layout option on an existing block with the same content model. Ends with the block checklist."
argument-hint: "[Figma URL(s) or node IDs | screenshot paths] [notes]"
---

# /figma-block

Convert a design into the **universal library**
(`src/projects/universal/blocks/<category>/<name>/`): either a brand-new
block, or a new `layout` option on an existing block when one already covers
the design's content model. Sources can be Figma frames, screenshots, asset
files or written notes, in any combination.

Rules for every block: `docs/block-standards.md`. The block is done when it
passes the block checklist (`.claude/skills/block-checklist/SKILL.md`). This
command adds only the design-to-block specifics. Older chapters in
`foodo-docs/block-build/` are background; where they disagree with
block-standards.md, block-standards.md wins.

A block that belongs to a converted site goes in its category folder like
any other, and is added to that site's
`src/projects/universal/templates/<site>/template.json` (Step 7). There is
no per-site block folder.

---

## Step 1. Gather inputs

### Called from `/build-template` or `/convert-site`

Inputs come from the caller. Don't ask questions:

- `refs`: desktop Figma URLs; `mobile.refs`: mobile Figma URLs
- `screenshots` / `mobile.screenshots`: image file paths
- `assets`: image or video files to use
- `notes`, `slot`, `variant`, and the target `<category>/<name>`
- the site identity (colours, fonts, mood) for the design fallbacks

Skip to Step 2. Still run Step 3's taxonomy check: if an existing block
covers the content model, say so in the report instead of building a
duplicate.

### Standalone

One `AskUserQuestion` call, skipping anything already given:

- **Design sources** (multiSelect): desktop Figma URL(s) or node IDs ·
  mobile Figma URL(s) · screenshot file path(s) · asset file path(s) ·
  written description only.
- **Notes / intent**: what the block is for, behaviour, animation, mobile
  behaviour, anything the frame doesn't show, and which site (template) it
  belongs to, if any.

---

## Step 2. Extract the design

Combine every source; don't treat them in isolation. Mobile is designed
first, desktop is the extension.

- **Figma URLs**: `get_design_context` for layout, layer names, colours,
  typography, spacing; `get_screenshot` when a visual check helps. Mobile
  frames define the base layout (stacking order, hidden elements, type
  sizes, touch targets).
- **Screenshots**: read each with the Read tool. Note layout, type
  hierarchy, colours, spacing, interactive elements, implied motion; on
  mobile shots, how columns collapse and how navigation changes.
- **Assets**: infer each one's role (background, product photo, logo,
  icon). Copy files into `public/assets/universal/<category>/<name>/` and
  reference them as `/assets/universal/<category>/<name>/<file>`; the push
  hosts them per env.
- **Notes only**: infer the layout.
- **No mobile source**: design mobile conservatively (single column,
  stacked, 44px touch targets).

Extract: layout (sections, columns, rows, overlaps), content slots (one per
piece of authored data), colour/font/spacing (below), and motion (entrances,
hover, marquee or scroll effects).

### Token mapping

Every colour and font becomes a contract token with the design value as the
fallback: `var(--surface-card, #16100e)`. With no theme the block looks
exactly like the design. Follow `docs/block-standards.md` §3.

**Bound Figma variables (pass-through).** When a layer's fill or text style
is bound to a Figma variable whose name is a contract token
(`brand-primary`, `surface-background`, `text-primary`, `border-subtle`,
`font-display`…; the list is `src/tokens/contract.ts`):

1. Read the **bound variable name**, not the rendered value.
2. Use it as the custom property with the resolved value as the fallback: a
   fill bound to `brand-primary` becomes `var(--brand-primary, <resolved hex>)`.
3. Check the name is still in the contract. Retired names map to their
   replacement (`brand-primary-foreground` → `--button-primary-foreground`,
   `surface-alt` → `--surface-muted`; full list: `REMOVED_TOKENS` in
   `src/tokens/contract.ts`). Spacing variables such as `space-6` are not
   contract names: use the closest `--space-*` design token
   (`--space-xs … --space-4xl`) with the resolved value as fallback, or the
   plain value.

**Everything else (screenshots, unbound layers): map by role, not by hue.**

- The section background is `--surface-background` even when it's dark, its
  text `--text-primary`; a contrasting band is `--surface-secondary` or
  `--brand-secondary` with its paired foreground; a filled button
  `--button-primary` + `--button-primary-foreground`; accents
  `--brand-primary` / `--brand-accent`; dividers `--border-*`.
- Flag each unbound Figma layer in the report as "unbound in Figma, mapped
  by role" so it can be fixed at the source.
- A colour with no clear role still becomes a token by its closest role. A
  private `--blk-*` variable is only for a value the user says must stay
  fixed across themes.

**Then check the pairing.** Whatever the design binds, text must use the
foreground paired with its surface (block-standards §3, "Readability"). If
the design binds `text-primary` on a `surface-secondary` panel, use
`--surface-secondary-foreground` and note it.

- Text over imagery gets a `var(--overlay, …)` scrim and `--text-inverse`.
- Fonts: `var(--font-display, '<design display font>', <generic>)` for
  headings, `var(--font-body, …)` for body. No font imports in the block;
  the site's typography loads them (in a template, `theme.fontImports`).
- Radius, shadow, spacing and type sizes may use the design tokens
  (`--radius-md`, `--space-lg`, `--font-size-xl`…), always with the design
  value as fallback, or plain values.

### Logos and embedded video

- **Logo**: extract the sub-node and check what's there before assuming it's
  the client's; Figma templates often leave a placeholder mark. No real logo
  → use the olivv clover + wordmark as an inline SVG placeholder.
- **Video fill**: no MCP tool extracts the bytes, only a poster still
  (`download_assets` on the node). Wire the component so an empty `videoSrc`
  falls back to that poster, and ask the user for the real video (a file to
  put under `public/assets/…`, or a hosted URL).

---

## Step 3. Taxonomy decision (before any file is written)

Read `src/projects/universal/taxonomy.ts` for the target category, plus the
category folder's generated `README.md` (each block's label, description and
templates).

Work out the design's **content model** (the shape of the data it needs, not
how it looks) and compare it with every entry's `model`. Skim neighbouring
categories if the design is ambiguous. **Also open 1–2 sibling blocks'
`component.tsx`**: the one-line `model` won't reveal an existing `layout`
value that already implements this design.

Then:

- **Same model as a `built` entry** → not a new block: a new `layout` enum
  value on that block (one schema, one folder, several render branches).
  Say which block, which of its fields already cover the design, and what's
  genuinely new. **Stop and confirm with `AskUserQuestion`** before editing
  the existing block.
- **Same model as a `planned` entry** → build it under that entry's id
  (`<category>/<name>`). If the planned id still uses an old prefix (some
  planned entries say `chrome/…`), use the Olivv category folder that fits
  what the block does and update the entry's id.
- **No match** → a new block (below).

For a new block:

- **Category**: the Olivv category slug for what the block does
  (`docs/block-standards.md` §1).
- **Name**: the registry name, kebab-case, globally unique and permanent
  once pushed. Prefix a generic name with its origin. Check it's free:
  `ls -d src/projects/universal/blocks/*/<name>` and
  `grep -l "\"name\": \"<name>\"" registry-mirror/*/blocks.json`.
- **Schema fields**: one per piece of authored content (text, image, link,
  boolean, array of items), named from `field-vocabulary.ts`, `taxonomy.ts`
  and sibling blocks.
- **Motion**: anything the design implies.

---

## Step 4. Confirm the target and where to show it

Before writing files, one `AskUserQuestion` call (skip when called from
another command):

- **Target**: `src/projects/universal/blocks/<category>/<name>/`
  (Recommended) or a different category/name; or, for a new layout, the
  existing block's folder.
- **Show it on**: a template page
  (`src/projects/universal/templates/<site>/template.json`, recommended when
  the block belongs to a converted site), a showcase page
  (`src/projects/universal/pages/<showcase|heroes|headers|footers|animations|whats-on>.config.json`),
  or nowhere (the dashboard opens any block on its own).

---

## Step 5. Write the files

**New block**: all 6 files, starting from `/scaffold-block`'s skeleton
(Step 3 there). **New layout**: edit `schema.ts` and `component.tsx` (and
`panel.yaml` if the layout needs new fields); leave the rest alone unless a
new token is needed.

### schema.ts

- One zod field per authored slot, with real defaults taken from the
  design's copy.
- **Reuse established names**: `description`, never `bodyText`;
  `items: z.array(...)`, never `item1Src…item10Src`. Shared names are what
  let blocks group into sub-categories and swap.
- Standard enums with `.default()`: `layout`, `tone`, `align`.
- Arrays have a real, populated `.default([...])`.
- Media defaults: a file under `public/assets/universal/<category>/<name>/`
  referenced as `/assets/universal/<category>/<name>/<file>`, or a full
  external URL. Stock placeholders are fine for generic content, never for a
  brand-specific asset.
- Colour props default to `''`.
- Simple icons are inline SVG in `component.tsx`, not hosted files.

### component.tsx

Follow `docs/block-standards.md` §3–4. Design-specific points:

- Replicate the visual hierarchy (heading → sub → body → CTA).
- `useThemeTokens()` spread onto the root style, as in the skeleton.
- Colours and fonts: `var(--token, <design value>)`, by inline `<style>`,
  style objects or Tailwind bracket classes; all are fine.
- Responsive: `container-type: inline-size` on the root, `@container` rules
  (or Tailwind's `@container` + `@3xl:` variants). Never viewport
  breakpoints: the Olivv editor canvas resizes the container, not the
  window.
- Prop-driven column counts go in an inline `<style>` or style object,
  never a Tailwind class assembled at runtime.
- The primary image goes through `useHost().Image` with a bare `<img>`
  fallback; images inside repeated items may be bare `<img>`. Every `<img>`
  has `width`, `height`, `sizes`, and eager/lazy loading by position
  (`foodo-docs/block-build/image-rules.md`).
- Links and buttons: `useHost().Link` / `.Button`, native tags as fallback.
- Header, footer and contact blocks read the venue's name, phone and
  address from `useSiteConfig()` with `fallback*` props.
- Display headings size with `clamp()` and can wrap.
- Full-bleed media: prefer `object-fit: contain` when `cover` would crop the
  subject at other aspect ratios.
- Motion: CSS `@keyframes` in the inline `<style>` or GSAP, preferred;
  `framer-motion` is allowed but check the block mounts in the Olivv lab
  (`bun run lab:smoke <category>/<name>`). Always pair motion with
  `@media (prefers-reduced-motion: reduce)` or `useReducedMotion()`.

### styles.css

A comment, unless the design needs something only CSS can express there.

### data.ts

`export default {};`

### meta.yaml

As in the skeleton: `category` and `name` equal the folders,
`perf.lazy: 'above-fold'` for heroes and `'below-fold'` otherwise,
`preview.layout: 'constrained' | 'natural'`, `theme.required` synced by
lint `--fix`.

### panel.yaml

- One widget per field: `segmented` (enums), `toggle`, `text`/`textarea`,
  `array` with `itemFields`, `imagePicker` (followed by an alt field, with a
  size `help:`), `slider`.
- **Every default matches `schema.ts` exactly**, array defaults item for
  item: Olivv's live preview renders `panel.yaml`'s own default.
- `showWhen: { path, equals }` for conditional fields.
- Colour props: `widget: color`, `default: ''`, help naming the fallback
  token. A Theme group may expose contract tokens as `widget: themeToken`
  with a `--token` path (`tokenKind: color`, default = the design value);
  never `themeToken` on a prop path.

---

## Step 6. Register and run the block checklist

1. **Taxonomy**: a new block flips its entry to `status: 'built'` (or adds
   it).
2. **Registry fields**: a `registry:` section in the block's `meta.yaml`
   (block-standards §1; `industries: [restaurants]` only when restaurant
   specific; `/upload-block` finishes the description and tags).
3. **Run the block checklist** (`.claude/skills/block-checklist/SKILL.md`)
   on `<category>/<name>`, every step. For a new layout on an existing
   block, every section the layout touches plus the cross-file check. Fix
   what it finds; don't report the block as done until it passes,
   including `check-taxonomy` showing no problem about this block.

---

## Step 7. Show it (if chosen in Step 4)

- **Template page**: append `{ "block": "<name>", "props": { … } }` to that
  page's `blocks` in `template.json` (props only where the site's copy
  differs from the defaults), then `bun run templates:check <site>`.
- **Showcase page**: append
  `{ "id": "universal:<category>/<name>", "props": { …schema defaults… } }`
  to the page config's `blocks`, keeping the existing `theme` and entries.

---

## Step 8. Report

- New block or new layout on `<category>/<name>`, and the taxonomy comparison
  behind it.
- Files created, and the template/showcase page it was added to (if any).
- How the layout was read from the design.
- Which Figma variables or design colours became which tokens; unbound layers
  mapped by role; any pairing corrected.
- Schema fields: reused names vs new ones (and why).
- Anything that couldn't be represented faithfully, and why.
- The block checklist report.

If the user reports something odd in the workbench preview (blank space at an
unusual device preset, say), trace the render path first (device presets,
the preview iframe sizing) before blaming the block.

---

## Hard rules

- Only write under `src/projects/universal/blocks/<olivv-category>/<name>/`
  (plus the taxonomy and the chosen page); no per-site folders.
- Never skip the Step 3 taxonomy check; never edit an existing block for a
  layout variant without confirming; never trust the ledger's one-line
  `model` alone.
- Never invent a field name without checking for an existing one.
- Every colour and font is `var(--token, <design value>)`; text uses the
  foreground paired with its surface.
- Container queries for responsive layout, never viewport breakpoints.
- Ask for inputs first when called standalone; confirm the target before
  writing; ask a clarifying question instead of guessing on a key decision.
- Never ship a stand-in for a brand-specific asset (a real logo, a
  purpose-built video); ask for the real one.
- `panel.yaml` array defaults never have fewer items than `schema.ts`'s.
- Never create files beyond the 6 block files.
- The block passes the block checklist before it is reported as done.
