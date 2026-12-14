---
description: "Bring a site built outside the system into line: move its blocks into the universal library's category folders, run the block checklist on each, and turn its page configs into one template.json; or re-audit an existing template and every block it uses"
argument-hint: "<imported project folder | template:<name>>"
---

# /align-template

Bring a site that was built outside the system into line with it, fixing
every violation in place: its blocks move into the universal library's
category folders and pass the token lint, and its page configs become one
`src/projects/universal/templates/<slug>/template.json`. Also re-audits an
existing template and every block it uses.

Rules: `docs/block-standards.md` (blocks) and `docs/templates.md`
(templates). Where an older doc in `foodo-docs/block-build/` disagrees
(token counts, `var()` fallbacks, `data.ts`, viewport breakpoints),
block-standards.md wins. In particular, **every `var()` of a contract token
has a fallback**.

---

## Usage

```
/align-template chutnee            # an imported project: src/projects/chutnee/ (or a path to its folder)
/align-template template:<name>    # an existing template: re-audit its theme and every block it uses
/align-template                    # no argument: ask which
```

If no argument is given, ask: "Which site should I align? (an imported
project such as `chutnee`, or `template:<name>`)"

---

## Steps

### 1. Discover

**Imported project** (`src/projects/<slug>/` or the given path): read
`project.json` for the page list and order, every `pages/*.config.json`, and
every block folder under `blocks/` (any depth). Confirm each block has the 6
files: `component.tsx`, `schema.ts`, `styles.css`, `data.ts`, `meta.yaml`,
`panel.yaml`.

**Existing template**: read `src/projects/universal/templates/<name>/template.json`
and resolve every `block` (and `chrome.*`) to its folder with
`ls -d src/projects/universal/blocks/*/<block>`. Skip to step 4.

### 2. Plan where each block goes (imported project only)

For every block, decide:

- **Reuse or import.** Search `src/projects/universal/taxonomy.ts` and the
  category folder's generated `README.md` (labels, descriptions, templates)
  for a library block with the same content model. If one fits, the template uses that
  block with this site's content as props, and the imported copy is dropped.
- **Category**: the Olivv category slug for what the block does
  (`docs/block-standards.md` §1): a navbar is `header`, a footer `footer`,
  a specials grid `menu`, a story section `about`. Never the site's name.
- **Registry name**: the block's folder name, prefixed with the slug when
  it's generic or already taken (`chutnee-navbar`). Check:
  `ls -d src/projects/universal/blocks/*/<name>` and
  `grep -l "\"name\": \"<name>\"" registry-mirror/*/blocks.json`.
- **Template name**: the slug, unless it's already a template on Olivv that
  wasn't made from this repo (`"name"` values in
  `registry-mirror/*/templates.json`); then propose another, or confirm the
  user means `templates:push --adopt`.

Print the plan (`old folder → reuse <category>/<name>` or
`→ blocks/<category>/<name>`) and get a yes before moving anything.

### 3. Move the blocks (imported project only)

For each block being imported:

1. Move its folder to `src/projects/universal/blocks/<category>/<name>/`
   (`git mv` when tracked).
2. `meta.yaml`: `category: <category>`, `name: <name>`; `id` =
   `blk_<category>_<name_with_underscores>`. `panel.yaml` `blockId` = the
   same id.
3. Media: any relative path (`/images/…`, `./hero.jpg`) becomes a file under
   `public/assets/universal/<category>/<name>/` referenced as `/assets/…`
   (the push hosts it per env), or the absolute URL on the project's
   deployed domain. Never a registry bucket URL.
4. Add a `registry:` section to the block's `meta.yaml`
   (`docs/block-standards.md` §1: `category`, `description`,
   `businessTags`, `industries: [restaurants]` only when restaurant
   specific) and a `taxonomy.ts` entry.

### 4. Fix every block

Run the block checklist (`.claude/skills/block-checklist/SKILL.md`) on each
block, every step: it covers the token lint and its hand fixes, readability,
the runtime contract, semantic HTML, images and every file. Font imports
removed from a block are loaded by the template's `fontImports`.

Imported blocks also need these alignment fixes, which the checklist only
detects:

**data.ts**: `export default {};`. If the file exports `dataSchema` +
`loader`, stop and tell the user: the push sends `data.ts` empty, so a block
that depends on live data needs a different design (props with real
defaults).

**schema.ts: numbered fields → arrays.** Collapse any group following
`<name><N><Role>` (`nav1Label`, `nav2Href`, `item3Src`) into a `z.array()`:

```ts
navLinks: z.array(z.object({ label: z.string(), href: z.string() })).default([
  { label: 'Home', href: '/' },
]),
```

**component.tsx**: `useThemeTokens()` spread onto the root style; after an
array refactor, `props.navLinks.map(...)` (a bare `navLinks.map` is the
usual bug).

**panel.yaml**: flat fields replaced by an array are removed, and the array
gets `widget: array` with `itemFields:` and a populated default (never a
JSON textarea).

Re-run the checklist's automated checks after these refactors.

### 5. Write or fix the template

**Imported project**: create `src/projects/universal/templates/<slug>/template.json`
(format: `docs/templates.md`) from the page configs:

- `name` = slug, `label` = `project.json` `title`, `description`,
  `category` (wizard category), `industry: "restaurants"`, `source`.
- `pages`: one per page config, in `project.json` order. `slug` `/` for
  home, else `/<page-slug>`; `title` from the page label; `description` from
  the config's `seo.description`.
- Blocks: each config entry `{ "id": "<slug>:<category>/<name>", "props" }`
  becomes `{ "block": "<registry name>", "props": { … } }` (the reused
  library block's name where step 2 chose reuse). The navbar that opens
  every page becomes `chrome.header`, the footer that closes it
  `chrome.footer`; remove them from the page lists. Relative image URLs in
  props are fixed as in step 3.
- **Theme** from the configs' `theme.tokens`:
  - `colors`: all 51 contract colours (`src/tokens/contract.ts`), nothing
    else. Map retired names: `brand-primary-foreground` →
    `--button-primary-foreground`, `brand-secondary-foreground` →
    `--button-secondary-foreground`, `surface-alt` → `--surface-muted`
    (`REMOVED_TOKENS`). Fill the rest by role (`/scaffold-template`, "The 51
    colours"). The blocks' own fallbacks are the most faithful source for a
    missing value (the same approach as `scripts/convert-pages-to-templates.ts`).
    Radius, shadow, spacing, motion, type-scale and z-index tokens don't go
    in `colors`; keep them in `design` only if the site needs values other
    than the blocks' fallbacks.
  - `typography`: `display` / `body` stacks from `font-display` /
    `font-body`, each a named web font with a fallback
    (`'Poppins', system-ui, sans-serif`), plus `fontImports` Google Fonts
    URLs.

**Existing template**: check the same rules on its `template.json`.

Then:

```bash
bun run templates:check <slug>
bun run blocks:check-contrast      # fix failing foregrounds, not brand colours
```

### 6. Retire the imported project

Once every block is moved or mapped to a library block and the template
passes its checks, ask before deleting `src/projects/<slug>/`: nothing
should reference it any more (`grep -rn "<slug>:" src/`).

### 7. Run the checks

```bash
bun run blocks:lint-tokens <category>/<name>…   # every block the template uses: 0 errors
bun run blocks:generate && bun run blocks:check
bun run templates:check <slug>
bun run blocks:check-contrast
bun test ./scripts
```

If any fails, diagnose and fix before reporting.

### 8. Report

```
ALIGN REPORT — <slug>
=====================

PLACEMENT
  navbar        → header/chutnee-navbar (moved)
  hero-split    → reused hero/site-hero (props carry the site's copy)
  …

BLOCKS (<n> checked)
  header/chutnee-navbar
    ✗ lint-tokens: 14 errors → 0 (literal colours → tokens, font @import removed)
    ✗ schema.ts — nav1-4Label/Href → navLinks array
    ✗ data.ts — seed data → export default {};
    ✗ panel.yaml — blockId updated; navLinks uses widget: array
  …

TEMPLATE  src/projects/universal/templates/<slug>/template.json
  ✓ <n> pages, chrome header/footer
  ✗ theme: 9 retired names mapped, 22 colours filled by role, 3 foregrounds fixed for contrast
  ✗ 4 relative image URLs → /assets/…

CHECKS
  ✓ block checklist on every block · blocks:check · templates:check · check-contrast · bun test
```

Print `✓ clean` for any block or template section with no violations.

---

## Hard rules

- Blocks end up only in `src/projects/universal/blocks/<olivv-category>/<name>/`;
  the site only in one `template.json`. No per-site block folder, no
  `pages/<slug>.config.json`.
- Never rename a block that has already been pushed (its key is in
  `registry-mirror/<env>/local.json`).
- Every block passes the block checklist (0 lint errors; every contract
  `var()` has a fallback).
- The template's theme has all 51 contract colours and passes
  `blocks:check-contrast`.
- Show the placement plan and get a yes before moving or deleting anything.
