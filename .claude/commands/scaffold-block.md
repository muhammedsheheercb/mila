---
description: "Create a new, empty 6-file block in the universal library (src/projects/universal/blocks/<category>/<name>/) that already passes the block checklist, ready to build from scratch"
argument-hint: "[category/name]"
---

# /scaffold-block

Create a 6-file block stub in the universal library that already follows
`docs/block-standards.md`, so the block checklist
(`.claude/skills/block-checklist/SKILL.md`) passes from day one.

Use this to build a block from scratch. To convert an existing React /
Next.js component use `/convert-block`; from a Figma design or screenshots,
`/figma-block`. One-off blocks for a single platform page belong
to `/olivv-block-builder-workflow` (`src/projects/tenents/`), not here.

---

## Step 1. Ask the setup questions

One `AskUserQuestion` call, skipping anything the user already said:

**Q1: Category.** The Olivv category slug, chosen by what the block does
(`docs/block-standards.md` §1). Offer the likely ones (`hero`, `about`,
`menu`, `features`, `gallery`, `cta`), with Other for the rest: `header`,
`footer`, `side-menu`, `testimonials`, `pricing`, `contact`, `faq`,
`navigation`, `content`, `misc`, `table-booking`, `events`, `ordering`,
`opening-hours`, `loader` (a site loading screen: build it to
`docs/block-standards.md` §7, from `loader/loader-brand-pulse`). Never a
restaurant, client or template name.

**Q2: Name.** Kebab-case. This is the block's Olivv registry name: globally
unique and permanent once pushed. Give a generic name its origin as a prefix
(`bky-table-booking-cta`, not `table-booking-cta`).

**Q3: Restaurant specific?** Yes if its job or default content is about food
(menus, dishes, booking, ordering, food copy or imagery) → meta.yaml
`registry.industries: [restaurants]`. No for common blocks (header, footer, contact,
FAQ, neutral content) → untagged.

---

## Step 2. Conflict check

Stop and report if any of these finds something:

```bash
ls -d src/projects/universal/blocks/*/<name>                          # name already used in the library
grep -l "\"name\": \"<name>\"" registry-mirror/*/blocks.json          # name already taken on Olivv
```

Also check `src/projects/universal/taxonomy.ts` for an entry with the same
content model. If one is `built`, the right move is probably a new `layout`
on that block, not a new block: say so and ask.

---

## Step 3. Write the 6 files

Into `src/projects/universal/blocks/<category>/<name>/`. (`bun run
blocks:new` is a placeholder in this repo and creates nothing; write the
files directly. The registry generator discovers any folder with the six
files.)

**`component.tsx`**

```tsx
import type { CSSProperties } from 'react';
import { useThemeTokens } from '@foodo/blocks-runtime';
import { propsSchema } from './schema';
import type { T<Pascal>Props } from './schema';

const CSS = `
.<slug>{container-type:inline-size;background:var(--surface-background,#ffffff);color:var(--text-primary,#141618);font-family:var(--font-body,system-ui,sans-serif)}
.<slug>-h{font-family:var(--font-display,Georgia,serif);margin:0}
@container (min-width:768px){ /* desktop layout */ }
`;

export default function <Pascal>Block(rawProps: unknown) {
  const props = propsSchema.parse(rawProps) as T<Pascal>Props;
  const tokens = useThemeTokens();

  return (
    <section className="<slug>" style={tokens as CSSProperties} data-block="<category>/<name>">
      <style>{CSS}</style>
      <h2 className="<slug>-h">{props.heading}</h2>
    </section>
  );
}
```

- `<Pascal>`: PascalCase of the name (`menu-grid` → `MenuGrid`). `<slug>`: a
  short class prefix unique to the block.
- Styling may be an inline `<style>` string (as above), style objects or
  Tailwind bracket classes (`bg-[var(--surface-card,#ffffff)]`). All are
  fine; every colour and font is `var(--token, <design value>)` either way.
- Responsive layout uses `@container`, not viewport `@media`.
- Add `useHost` (links, buttons, the primary image), `useReducedMotion`,
  `useSiteConfig`, GSAP and so on only when the block needs them.

**`schema.ts`**

```ts
import { z } from 'zod';

export const propsSchema = z.object({
  heading: z.string().default('<real default copy>'),
});

export type T<Pascal>Props = z.infer<typeof propsSchema>;
```

Field names come from `src/projects/universal/field-vocabulary.ts` and the
sibling blocks (`heading`, `headingAccent`, `description`, `items`…). Colour
props default to `''`.

**`styles.css`**

```css
/* <category>/<name>: styling lives in component.tsx. */
```

**`data.ts`**

```ts
export default {};
```

**`meta.yaml`**

```yaml
id: blk_<category>_<name_with_underscores>
name: <name>
label: <Human Readable Label>
description: >-
  <One or two sentences on what the block is.>
category: <category>
type: block # chrome for header/footer
framework: react
language: tsx
version: 1.0.0
schemaVersion: 1
status: draft
tags:
  - <category>
  - universal

preview:
  layout: "constrained" # 'natural' for full-height heroes and sticky stacks

theme:
  required: [] # bun run blocks:lint-tokens --fix fills it

slots: []

perf:
  lazy: "below-fold" # 'above-fold' for heroes, 'never' for headers
  weightHint: light

# Olivv registry fields — what `bun run blocks:push` sends (block-standards §1).
registry:
  category: <Olivv category name> # Hero, Menu, Table booking… (the folder's TOlivvCategory)
  industries: [restaurants] # only if Q3 said yes; leave out for common blocks
  businessTags: [restaurant, cafe, bar] # placeholder (GENERAL); /upload-block finishes it
  description: "TODO(/upload-block): <what it is>. <Venue types>, <design> styling."
```

Add `render: { overlay: true }` for a fixed or sticky block (headers,
announcement bars).

**`panel.yaml`**

```yaml
version: 1
blockId: blk_<category>_<name_with_underscores>
blockVersion: 1.0.0
groups:
  - id: copy
    label: Heading & text
    fields:
      - path: heading
        widget: text
        label: Heading
        default: "<same default as schema.ts>"
```

---

## Step 4. Register it

1. **Taxonomy.** Add (or flip to `built`) an entry in
   `src/projects/universal/taxonomy.ts`:
   `{ id: '<category>/<name>', model: '<the content model in a few words>', status: 'built' }`.
2. **Registry fields.** The `registry:` section of `meta.yaml` (Step 3)
   holds `category`, a placeholder `description`, `businessTags` (reuse a
   set from `VENUE_TAG_SETS` in `upload-manifest.ts`, such as `GENERAL`) and
   `industries: [restaurants]` if Q3 said yes. Leave the description marked
   for `/upload-block` to finish once the block is built. `bun run
blocks:generate` turns it into the upload manifest entry
   `<category>/<name>` and adds the block to its category's `README.md`.

---

## Step 5. Run the block checklist

Run the block checklist (`.claude/skills/block-checklist/SKILL.md`) on
`<category>/<name>`, every step. The stub should pass as written; fix
anything that doesn't before reporting.

---

## Step 6. Report

```
✓ Scaffolded universal:<category>/<name>
  src/projects/universal/blocks/<category>/<name>/
  ├── component.tsx   (token-safe skeleton, container queries)
  ├── schema.ts       (heading only; add fields)
  ├── styles.css      (comment)
  ├── data.ts         (export default {};)
  ├── meta.yaml       (theme.required synced by lint --fix)
  └── panel.yaml      (one group)
  registry: meta.yaml registry: section (description to finish with /upload-block)
  industries: restaurants | untagged
  block checklist: ✓ (lint-tokens 0 errors · blocks:check · tests)

Next:
  1. Build the layout: fields in schema.ts, matching panel.yaml controls with the same defaults.
  2. Every colour and font as var(--token, <design value>), text paired with its surface (block-standards §3).
  3. When the layout is built, the block checklist runs again in full; then /upload-block <category>/<name> for the registry description.
```

---

## Hard rules

- Only ever write under `src/projects/universal/blocks/<olivv-category>/<name>/`.
- Never reuse a registry name that exists locally or on Olivv, and never
  rename the folder after a push.
- Never create files beyond the 6 block files (plus the taxonomy entry).
  The registry fields go in `meta.yaml`, not a separate file.
- `component.tsx` takes `(rawProps: unknown)` and calls `propsSchema.parse(rawProps)`.
- Don't invent placeholder fields; add only what the block will render.
