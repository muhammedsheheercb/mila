---
description: "One-time setup for a new site: create src/projects/universal/templates/<slug>/template.json with the site's name, theme and empty page list, ready for blocks"
argument-hint: "[site name]"
---

# /scaffold-template

One-time setup for a new site (template) in the universal project: creates
`src/projects/universal/templates/<slug>/template.json` with the site's
name, theme and page list, ready for blocks to be added as they're built.

A template is a whole website as data (`docs/templates.md`): its theme, its
header and footer (`chrome`), and its pages, each an ordered list of blocks
referenced by **registry name**. The blocks themselves live in the shared
category folders (`src/projects/universal/blocks/<category>/<name>/`); there
is no per-site block folder and no per-site page config.

This command only does setup. Blocks are built with `/figma-block`,
`/convert-block` or `/scaffold-block` (each ends with the block checklist)
and then added to the template. To convert a whole live site in one go, use `/convert-site`.

---

## Step 1. Gather inputs

One `AskUserQuestion` call, skipping anything already given:

- **Slug**: lowercase, dashes (`corner-diner`, not `Corner_Diner`). It is the
  folder name and the Olivv template name, so it must be unique: check
  `ls src/projects/universal/templates/` and the `"name"` values in
  `registry-mirror/production/templates.json` and
  `registry-mirror/staging/templates.json` (e.g. `vu-lounge`, `tikka-nation`
  and `charcoal-heritage` already exist on Olivv). On a clash, pick another
  slug; `templates:push --adopt` is only for deliberately taking over an
  existing Olivv template.
- **Label**: the display name ("Corner Diner").
- **Wizard category**: `fine_dining`, `casual`, `cafe`, `fast_food`, `bar` or
  `food_truck`.
- **Industry**: from `src/projects/universal/industries.ts` (`restaurants`
  for now).
- **Source**: a URL, Figma file or client name.
- **Pages**: the page list in site order (default: Home only).
- **Brand colours and fonts, if known**: the main brand colour, accent,
  page background and text colours; display and body font families. If not
  known, start from a reference palette and refine once the first block's
  design reveals the real values.

---

## Step 2. Write `template.json`

`src/projects/universal/templates/<slug>/template.json` (format and rules:
`docs/templates.md`, types in `src/lib/template-core.ts`):

```jsonc
{
  "name": "<slug>",
  "label": "<Label>",
  "description": "<one sentence on the site and its look>",
  "category": "<wizard category>",
  "industry": "restaurants",
  "source": "<URL / Figma file / client>",
  "theme": {
    "colors": {
      /* all 51 contract colours, see below */
    },
    "typography": {
      "display": "'<Display font>', Georgia, serif",
      "body": "'<Body font>', system-ui, sans-serif",
    },
    "fontImports": [
      "https://fonts.googleapis.com/css2?family=<Display+Font>&display=swap",
      "https://fonts.googleapis.com/css2?family=<Body+Font>&display=swap",
    ],
  },
  "pages": [{ "slug": "/", "title": "Home", "blocks": [] }],
}
```

- `chrome` (header and footer) is added once those blocks exist:
  `"chrome": { "header": { "block": "<header-name>" }, "footer": { "block": "<footer-name>" } }`.
- `fontImports` are `fonts.googleapis.com` URLs only (Olivv drops other
  hosts). `googleFontUrl()` in `src/lib/template-core.ts` builds one from a
  stack.
- `theme.design` (radius, shadow, spacing… tokens) is optional; add it only
  when the site's design needs values other than the blocks' own fallbacks.

### The 51 colours

`theme.colors` holds exactly the 51 contract colours from
`src/tokens/contract.ts` (`COLOR_TOKENS`), no more and no fewer. Fill them by
role (`docs/block-standards.md` §3):

1. Start from the closest reference palette in `src/tokens/reference-palettes.ts`
   (`light`, `dark` or `brand`); each already passes every readability pair.
2. Set the brand roles from the site: `--brand-primary` (+ `-hover`,
   `-active` about 10% and 20% darker), `--brand-secondary` (+ `-hover`),
   `--brand-accent`; `--button-primary` usually equals `--brand-primary`,
   `--text-link` and `--border-focus` follow it.
3. Set the surfaces from the site's page and card backgrounds, then give
   every surface, button and state colour its `-foreground` so the pair
   reads (4.5:1 for body text; 3:1 for `--text-muted`, `--text-tertiary`,
   `--text-eyebrow`).
4. With no brand colours yet, keep the reference palette as is and say so in
   the report: it's a placeholder until the first block's design gives the
   real values.

Retired names (`--brand-primary-foreground`, `--surface-alt`, the old
radius/shadow/spacing/z-index token sets in `theme.colors`) don't belong
here; `templates:check` rejects any non-contract name.

---

## Step 3. Check the theme

```bash
bun run blocks:check-contrast        # the template's theme passes every readability pair
bun run templates:check <slug>       # shape, slugs, theme
```

Until the first block is added, `templates:check` reports
`page / has no blocks`; that's expected. Every other problem must be fixed
now. A contrast failure names the pair (`--text-muted on --surface-card is
2.9:1, needs 3:1`): adjust the foreground, not the brand colour.

No registration step: the app and the scripts find every
`templates/*/template.json` on their own. The template shows up under
**Dashboard → Templates** and at `/template/<slug>` once it has blocks.

---

## Step 4. Report

- Slug, label, category and the file path.
- Whether the colours came from the user or a reference palette
  (placeholders flagged, to be replaced with the real design values when the
  first block is built).
- `blocks:check-contrast` result for the template.
- Next step: build the first block (`/figma-block`, `/convert-block`,
  `/scaffold-block`) into its category folder, then add it to
  a page here as `{ "block": "<registry-name>", "props": { … } }` and run
  `bun run templates:check <slug>`. Header and footer go in `chrome`.

---

## Hard rules

- Never create `src/projects/universal/blocks/<slug>/` or a
  `pages/<slug>.config.json`: blocks go in category folders, the site in
  this one `template.json`.
- The slug is unique locally and on Olivv, lowercase with dashes, without
  noise like `-template` or `-site`.
- `theme.colors` has all 51 contract colours and nothing else, and passes
  `blocks:check-contrast`.
- Pages start empty; blocks are added as they're built.
