---
description: "Write a library block's Olivv registry fields (the registry: section of its meta.yaml): category, sub-category, description, business tags, industries and AI eligibility, ready for /push-blocks"
argument-hint: "<category/name>"
---

# /upload-block

Given a block already built under `src/projects/universal/blocks/<category>/<name>/`,
work out its Olivv registry fields and write them into the `registry:`
section of its `meta.yaml`. `bun run blocks:push` (via `/push-blocks`) reads
that section and uploads the block, its media and its sub-category; nobody
fills in Olivv's "New block" form by hand.

The folder is the block's Olivv category and the leaf is its registry name
(`docs/block-standards.md` §1). `bun run blocks:generate` collects every
block's `registry:` section into `upload-manifest.generated.ts` under the key
`<category>/<name>`, the same as the folder path; never edit that file.

This command doesn't push. What a push sends and how it versions:
`/push-blocks`.

---

## Step 1. Identify the block

If not already given, ask which block (`category/name`). Resolve to
`src/projects/universal/blocks/<category>/<name>/` and read all 6 files plus
its `taxonomy.ts` entry.

The block should already pass the block checklist
(`.claude/skills/block-checklist/SKILL.md`). If it hasn't been run on this
block since its last change, run it first: a registry entry for a block that
fails lint or has `panel.yaml` defaults out of step with `schema.ts` ships
that bug to production.

---

## Step 2. Derive the registry fields

- **Name** — the block's folder name (`<name>`), already lowercase/dashes.
  It is the Olivv registry name, which is globally unique: a generic name
  (`photo-gallery`) should already carry its origin as a prefix
  (`bky-table-booking-cta`). Leave `registry.name` out; it defaults to the
  folder. It is only set where an older entry pinned it, and then it must
  equal the folder.
- **Category** — `registry.category` is the Olivv category of the block's
  folder. `TOlivvCategory` in `src/projects/universal/upload-manifest.ts` is
  the live list, one per folder slug: `header` → Header, `footer` → Footer,
  `side-menu` → Side menu, `hero` → Hero, `features` → Features, `about` →
  About, `testimonials` → Testimonials, `pricing` → Pricing, `cta` → Call to
  action, `contact` → Contact, `faq` → FAQ, `gallery` → Gallery, `menu` →
  Menu, `navigation` → Navigation, `content` → Content, `misc` → Misc,
  `table-booking` → Table booking, `events` → Events, `ordering` → Ordering,
  `opening-hours` → Opening hours, `system` → System (the mandatory system
  pages only; always `aiEligible: false`), `loader` → Loading screen (site
  loading screens only; sub-category Logo, Wordmark or Minimal;
  `docs/block-standards.md` §7).
  - The judgement call ("what does this block DO?") is made when the folder
    is chosen, not here. If the folder looks wrong for what the block does
    (a booking panel under `cta/`, opening hours under `contact/`), say so
    before the block is ever pushed: moving it later is safe (the registry
    name is the leaf, not the parent), but `meta.yaml` `category` and
    `registry.category`, `registry-mirror/<env>/local.json` and any
    `taxonomy.ts` / `subcategories.ts` reference must move with it (the
    upload manifest key follows the folder on `blocks:generate`).
  - A new category slug must also reach `KNOWN_CATEGORY_SLUGS` in the
    backend AND be seeded into `block_categories`, or the push fails the
    block with `unknown Olivv category "<name>"`.
- **Sub-category** — REQUIRED for any category the taxonomy already covers.
  Pick from `src/projects/universal/subcategories.ts` and use the
  sub-category's `name` (not its slug); the push resolves by lowercased name.
  - The sub-category is what makes a block swappable: the editor's swap picker
    only offers blocks that share one, so a block left un-grouped is invisible
    to it.
  - It carries a `commonFields` contract, and the backend REJECTS a version
    whose `panel.yaml` omits any of those fields. Run
    `bun run blocks:check-subcategories`: it applies the same rule locally,
    so a violation is a failed script instead of a half-finished upload that
    already created the lineage.
  - A genuinely new content model needs a NEW `SUBCATEGORIES` entry first, with
    `commonFields` set to the intersection of the family's real schema keys.
    Don't force a block into an existing family it only half fits: if it would
    have to declare fields its design has no place for, it is its own model —
    a singleton sub-category is the correct answer, not a workaround.
    `/subcategory-block` prepares one.
  - Field names must come from `src/projects/universal/field-vocabulary.ts`. A
    new block that invents `headingLine2` instead of `headingAccent` will not
    group with its family, which is the whole problem the vocabulary exists to
    prevent. `bun run blocks:normalize --dry-run` reports any retired name.
- **Description** — what the block is, then a closing
  `<venue types>, <design> styling.` clause. Roughly **25 words**; the hard
  limit is 500 chars (`registry/blocks/schemas.ts:187`), there is no word
  limit. Draw the first part from `meta.yaml`'s `description`, rewritten
  rather than truncated.
  - The closing clause is not decoration. The layout sentence alone doesn't
    answer the question someone actually has in the picker — whether this
    block belongs on THEIR site. Two blocks can both be a photo-and-copy
    split and suit opposite venues.
  - Name the venue types in prose to match `businessTags` exactly, so the
    description and the filter never disagree. Design gets two words:
    `bold gradient`, `dark premium`, `frosted modern`, `elegant serif`,
    `warm gold-accented`, `neutral flexible`.
  - Blocks converted from the same site share one design language, so they
    close the same way.
- **AI-eligible** — `registry.aiEligible`, default true. State plainly
  whether this block's _default content_ looks generic-safe (reusable
  placeholder copy/imagery) or carries something source-site-specific (a
  real name, a real address, imagery tied to one venue). Set
  `aiEligible: false` when it's site-specific, and say so in the report: it
  is the user's call to flip, not something to decide silently.
- **Business tags** — **2–3 tags**, naming the venue types the block's
  DEFAULT content and design actually read as. Reuse a set from
  `VENUE_TAG_SETS` in `upload-manifest.ts` (`GENERAL`, `SIT_DOWN`, `CAFE`,
  `FINE_DINING`, `BAR`, `FOOD_TRUCK`, `TAKEAWAY`, or the per-site sets such
  as `BKY` and `VU_LOUNGE`) rather than inventing a fresh array.
  - Understand what a tag does before adding or dropping one: the backend
    filters with `$in` (`modules/library/service.ts:201`), so a type that
    isn't tagged is not offered the block AT ALL. The picker has no fallback;
    AI composition falls back only when a whole category comes back empty
    (`site-composition-prefilter.ts:129`). Adding a tag widens reach — it
    does not improve ranking, because there is no ranking.
  - These used to run to ten tags per block, which read as "suits anything"
    but spent the filter's whole vocabulary on every block, so nothing was
    distinguished. Narrow is the point; don't drift back.
  - If `taxonomy.ts` has a `serves` value (e.g. `'fine dining'`, `'bar'`,
    `'food truck'`), that is the set. For blocks converted from one site,
    the venue types follow that site's design language, not the individual
    block.
- **Industries** (`registry.industries`; pushed as Olivv filter levels, a
  HARD filter). Set `industries: [restaurants]` only when the block's job or
  default content is restaurant specific: menus, dishes, table booking,
  ordering, food copy or imagery. Leave it out for common blocks (header,
  footer, navigation, contact, FAQ, misc, neutral content), which then reach
  every industry. CTA copy such as "Reserve a table" doesn't count on its
  own. Rule and examples: `docs/block-standards.md` §1 and
  `src/projects/universal/industries.ts`.

---

## Step 3. Write it and report

Write the fields into the `registry:` section at the end of the block's
`meta.yaml`:

```yaml
registry:
  category: Table booking
  subCategory: <sub-category name> # from subcategories.ts
  industries: [restaurants] # omit for a common block
  businessTags: [bakery, cafe, coffee-shop] # the BKY set
  # aiEligible: false                  # only when the defaults are source-site specific
  description: "<what it is>. Bakeries and cafes, bold wordmark styling."
```

(`table-booking/bky-table-booking-cta/meta.yaml` is a real one to compare
against.)

Then:

```bash
bun run blocks:generate && bun run blocks:check   # regenerates the upload manifest and the category README.md
bun run blocks:check-subcategories                # if subCategory is set
bun test ./scripts                                # every block has a registry: section matching its folder
```

Report each field with a one-line reason where the value wasn't a direct
lookup (category and business tags almost always need one).

Don't push from this command. Suggest the next step instead:
`/push-blocks <category>/<name> staging` (or the registry console at
`http://localhost:5175/registry`), which also syncs `registry-mirror/` for
the commit.
