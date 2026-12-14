---
description: "Build the site a template spec YAML (foodo-templates/<slug>.yaml) describes: route each block to the right builder, run the block checklist on each, and assemble one template.json"
argument-hint: "<path to the template spec YAML>"
---

# /build-template

Read a template spec YAML and build the site it describes: every block it
lists, built (or reused) in the universal library's category folders, and
one `src/projects/universal/templates/<slug>/template.json` that puts them on
pages. Each block is routed to the right command by its `source.type`.

Block rules: `docs/block-standards.md`. Template format and checks:
`docs/templates.md`. To convert a live site without a spec YAML, use
`/convert-site`.

---

## What you receive

A path to a template spec YAML (`foodo-templates/<slug>.yaml`, shape in
`foodo-templates/_blank-template.yaml` and `_pages-schema.yaml`):

```
/build-template foodo-templates/marhaba.yaml
```

---

## Step 1. Read and parse the YAML

Store:

- `slug`, `name`, `category`, `description`
- `identity`: fonts, `brand_primary`, `brand_accent`, `mood`
- `assets`: `source` and `hosted_base_url`
- `shared`: `nav` and `footer` (and `restaurant_schema`)
- `pages`: every page, its `seo`, and its blocks in order

For each block: `slot`, `variant`, `block_id`, `source.type`
(`unique-instruction` | `web-component` | `figma`), `source.refs`,
`source.screenshots`, `source.assets`, `source.mobile.*`, `source.skill`,
`fields` and `notes`.

### Turning `block_id` into a library block

Older spec files write `block_id: <slug>:<category>/<block-name>`
(`marhaba:hero/navbar`). Every block now lives at
`src/projects/universal/blocks/<olivv-category>/<registry-name>/`, so work
out both parts:

- **Category**: the Olivv category slug for what the block does
  (`docs/block-standards.md` §1), not the YAML's folder. A navbar is
  `header`, a specials carousel is `menu`, a logo strip is `content` or
  `gallery`, an about intro is `about`.
- **Registry name**: the YAML's `<block-name>`, prefixed with the slug when
  it's generic or already taken (`marhaba-navbar`, `marhaba-footer`). Check:
  `ls -d src/projects/universal/blocks/*/<name>` and
  `grep -l "\"name\": \"<name>\"" registry-mirror/*/blocks.json`.
- A spec that already writes `block_id: <category>/<name>` is used as is.

### `fields:`

When present, `fields:` is the authoritative schema; don't infer
differently from the source. When absent, infer from the source.

| YAML type       | `schema.ts`              | `panel.yaml` widget                 |
| --------------- | ------------------------ | ----------------------------------- |
| `string`        | `z.string()`             | `text` / `textarea` (multiline)     |
| `boolean`       | `z.boolean()`            | `toggle`                            |
| `number`        | `z.number()`             | `slider`                            |
| `image`         | `z.string()`             | `imagePicker` (+ an alt field)      |
| `url` / `email` | `z.string()`             | `text`                              |
| `repeater`      | `z.array(z.object({…}))` | `array` with matching `itemFields:` |

---

## Step 1b. Resolve the asset strategy

`assets.source` decides every image default:

- **`hosted`**: the source site is deployed. Download each image the source
  component references (`hosted_base_url` + its path) into
  `public/assets/universal/<category>/<name>/` and reference it as
  `/assets/universal/<category>/<name>/<file>`; the push hosts it per env.
  If a path can't be resolved, fall back to Pexels.
- **`pexels`**: search Pexels per image using the block's `slot`,
  `variant` and `notes` (hero → "restaurant interior warm", story → "cafe
  interior cozy", food → the dish). Use the full Pexels URL, or download it
  as above.
- **`figma`**: images come out of the Figma conversion in Step 4.
- **blank**: ask whether the source site has a live URL (→ `hosted`) or not
  (→ `pexels`), and write the answer back into the YAML's `assets` section.

## Step 1c. Generic identity rules

Templates built from a spec ship with neutral, dashboard-ready content, not
the source brand:

- **Logos**: every logo field (`imagePicker` whose path contains `logo`)
  defaults to the generic dashboard logo
  `https://staging-olive-assets.s3.eu-west-3.amazonaws.com/logo.svg`, in
  `panel.yaml` and `schema.ts`. Render it at its natural ratio
  (`h-8 w-auto object-contain`), never a square crop.
- **Brand text**: venue name → `{{site.name}}`; phone → `{{site.phone}}`;
  address → `{{site.location}}`; venue type → `{{site.type}}`; hostname →
  `{{site.hostname}}`; copyright → `© 2025 {{site.name}}` (a literal year;
  `{{site.year}}` is planned, not active); brand slogans → a generic line
  ("Crafted with care"); emails → `hello@yourcafe.com`; social links → bare
  platform URLs (`https://instagram.com`).
- Header, footer and contact blocks still read live venue data through
  `useSiteConfig()`, with `fallback*` props.

---

## Step 2. Create the template if it doesn't exist

If `src/projects/universal/templates/<slug>/template.json` exists, continue
to Step 3.

Otherwise follow `/scaffold-template` Step 2 with these inputs:

- `name` = `slug` (check it's unique locally and in
  `registry-mirror/*/templates.json`; `tikka-nation` and `charcoal-heritage`,
  for example, already exist on Olivv: pick another name, or confirm the
  user means to take that template over with `templates:push --adopt`);
  `label` = `name` from the YAML; `category` mapped to a wizard category
  (`fine_dining`, `casual`, `cafe`, `fast_food`, `bar`, `food_truck`);
  `industry` = `restaurants`; `source` = the YAML path.
- **Theme**: all 51 contract colours, by role (`/scaffold-template`, "The
  51 colours"). Start from the reference palette closest to `identity.mood`
  (`light`, `dark` or `brand` in `src/tokens/reference-palettes.ts`), set
  `--brand-primary` / `--button-primary` / `--text-link` / `--border-focus`
  from `identity.brand_primary` (hover and active about 10% and 20% darker),
  `--brand-accent` from `identity.brand_accent`, and tint the surfaces
  lightly towards the brand if the mood calls for it. Then fix every
  foreground until `bun run blocks:check-contrast` passes.
- **Typography**: `display` = `'<identity.font_display>', Georgia, serif`,
  `body` = `'<identity.font_body>', system-ui, sans-serif`, with a
  `fontImports` Google Fonts URL for each.
- **Pages**: one entry per YAML page key, in order: `slug` `/` for home,
  else `/<kebab-key>` (`our_story` → `/our-story`); `title` title-cased;
  `description` from the page's `seo.description` (keep `{business_name}`
  placeholders). `blocks: []`.

---

## Step 3. Show the build plan and confirm

Print every block before building anything:

```
Template: <name> (<slug>) → src/projects/universal/templates/<slug>/template.json

CHROME
─────────────────────────────────────────────────────────────────────────
SLOT     LIBRARY BLOCK                       SOURCE
─────────────────────────────────────────────────────────────────────────
header   header/marhaba-navbar               web-component → https://…
footer   footer/marhaba-footer               web-component → https://…

PAGE BLOCKS
─────────────────────────────────────────────────────────────────────────
PAGE     SLOT               LIBRARY BLOCK                    SOURCE
─────────────────────────────────────────────────────────────────────────
home     hero               hero/marhaba-hero-video          web-component → https://…
home     content-specials   menu/signature-specials          unique-instruction
…
─────────────────────────────────────────────────────────────────────────
Total: X blocks (2 chrome + Y page blocks across Z pages)
```

Mark each block:

- **REUSE**: an existing library block already has this content model
  (search `taxonomy.ts` and the category folder's generated `README.md`,
  which lists each block's label, description and templates). It's placed in the template with props carrying this
  site's content, not rebuilt.
- **SKIP**: the target folder already exists (built in an earlier run).
- **BUILD**: everything else.

Ask: "Ready to build? Type yes to start, or name blocks to skip or reuse
differently." Wait for confirmation.

---

## Step 4. Build the blocks

Chrome first (`shared.nav` → header, `shared.footer` → footer), then page
blocks, page by page, top to bottom, one at a time.

For each block:

### 4a. Existing?

If `src/projects/universal/blocks/<category>/<name>/` exists, print
`[SKIP] <category>/<name> already exists` and go to 4d.

### 4b. Route by `source.type`

- **`web-component`**: follow `/convert-block` in "called from another
  command" mode, with the first URL in `source.refs` as the source, the
  target `<category>/<name>`, and `slot`, `variant`, `notes` as context.
  Check the source's mobile view too: the mobile layout must stand on its
  own (single column, 44px touch targets, readable type), not a shrunken
  desktop.
- **`figma`**: follow `/figma-block` in "called from another command" mode,
  passing `refs`, `screenshots`, `assets`, `mobile.refs`,
  `mobile.screenshots`, `notes`, `slot`, `variant`, the target and the
  identity.
- **`unique-instruction`**: if `source.skill` names a command
  (`3d-model-block`, `scroll-scrub-video-hero`…), follow it; otherwise
  `/scaffold-block` for the stub, then build it out from `variant`, `notes`
  and the identity.

Every block gets a `registry:` section in its `meta.yaml`
(`docs/block-standards.md` §1; `industries: [restaurants]` only when
restaurant specific) and a `taxonomy.ts` entry.

### 4c. Run the block checklist

Run the block checklist (`.claude/skills/block-checklist/SKILL.md`) on
`<category>/<name>`, every step (the routed command ends with it; don't skip
it for a stub built out from `/scaffold-block`). Fix every violation before
moving on.

### 4d. Add it to the template

Edit `templates/<slug>/template.json`:

- header / footer → `chrome.header` / `chrome.footer`:
  `{ "block": "<name>", "props": { … } }`
- page blocks → append `{ "block": "<name>", "props": { … } }` to that
  page's `blocks`, in YAML order. Skip if the page already has it at that
  position.

`props` carry what differs from the block's defaults for this site (for a
REUSE block, the site's copy and images); omit `props` when the defaults
are right.

### 4e. Progress

```
[✓] <page> / <slot> — <category>/<name> (<source.type> | reused)
```

---

## Step 5. Check the whole template

```bash
bun run blocks:generate && bun run blocks:check
bun run templates:check <slug>
bun run blocks:check-contrast
bun test ./scripts
```

Then open `/template/<slug>` (`bun run dev`, port 5175) and look at every
page, also under the palette switch's light and dark reference palettes.

---

## Step 6. Final report

```
Build complete — <name>
─────────────────────────────────────────────────────
✓ Built:    X blocks
↺ Reused:   R blocks
⊘ Skipped:  Y blocks (already existed)
✗ Failed:   Z blocks (each with the reason)
─────────────────────────────────────────────────────

Template: src/projects/universal/templates/<slug>/template.json (<n> pages)
Checks:   block checklist ✓ on every built block · templates:check ✓ · check-contrast ✓

Next:
  1. Review /template/<slug> page by page.
  2. /upload-block for each new block's registry description and tags (meta.yaml registry:).
  3. Push: /push-blocks <keys> staging, then bun run templates:push <slug> --env staging --dry-run.
  4. Set status: complete in foodo-templates/<slug>.yaml.
```

---

## Hard rules

- Never create `src/projects/<slug>/`, `src/projects/universal/blocks/<slug>/`
  or a `pages/*.config.json`: blocks go in category folders, the site in one
  `template.json`.
- Build one block at a time so the user can supervise each; never build them
  all in one go.
- Never overwrite an existing block folder; skip with a clear message.
- Never skip Step 3: show the plan and wait for confirmation.
- Never pass a failed block silently: report it, then ask whether to
  continue or stop.
- Use the YAML's `identity` as the design context and as the template
  theme's source.
- Add each block to `template.json` right after it's built and verified.
- Every built block passes the block checklist, and the template passes
  `templates:check` and `blocks:check-contrast`.
- Every block is mobile first and looks intentional at 375px wide.
