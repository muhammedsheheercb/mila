---
description: "Check that two or more blocks share the same content contract (exact schema match) and write the sub-category they belong in to src/projects/universal/subcategories.ts, with its commonFields"
argument-hint: "<category/name> <category/name> [...]"
---

# /subcategory-block

Given two or more blocks the user believes share the same content contract,
verify that and produce the sub-category they belong in: an entry in
`src/projects/universal/subcategories.ts` (which `blocks:push` creates on
Olivv), plus the values for Olivv's **Registry → Blocks → Sub-categories →
New sub-category** form for anyone creating it by hand.

This command prepares the sub-category. It does not push anything; each
block is then shipped with `/push-blocks` (or `/upload-block` first, for
its `registry:` fields).

Scope: only ever the blocks the user names, never a sweep of the whole
library. Field names are only reliably shared where they come from
`src/projects/universal/field-vocabulary.ts`, so exact-match comparison is
the only safe basis for a sub-category.

---

## Step 1. Identify the blocks

If not already given, ask which blocks (`category/name`, two or more).
Resolve each to `src/projects/universal/blocks/<category>/<name>/` and read
its `schema.ts`, `panel.yaml` and `meta.yaml` (including its `registry:`
section).

All blocks must sit in the **same category folder**: the folder is the
block's Olivv category, and a sub-category can't span categories. If they
don't, stop and say so.

Also read `src/projects/universal/subcategories.ts`. If one of the blocks
already belongs to a sub-category, or an existing sub-category's
`commonFields` already fits all of them, propose joining it instead of
creating a new one.

---

## Step 2. Verify an exact schema match. Do this before quoting any field

Extract each block's top-level `propsSchema` fields (name, zod type and, for
arrays, the item shape). Diff every block against the first one, field by
field.

**A field counts as shared only if it appears in every block being grouped,
with the same name and the same zod type and shape.** Array item shapes must
match too: `z.object({ src, alt })` in one block and
`z.object({ src, alt, caption })` in another do _not_ match.

**Leave single-value enums out of the shared set even when the name
matches** (e.g. `layout: z.enum(['grid'])` vs `layout: z.enum(['staggered'])`).
These are fixed render variants baked into each component, not content a
user edits, so there's nothing to preserve across a swap.

**Leave colour props out.** Under `docs/block-standards.md` §3 they default
to `''` and fall back to theme tokens; they style the block rather than
carry content.

If any block has a mismatch (missing field, extra field, different type or
shape on a shared name), **stop and report the exact diff**, field by
field. Don't propose a sub-category for blocks that fail this check. Suggest
the smallest fix if one exists (e.g. "add `headingAccent` to `<block>`,
defaulted to match", or a rename to the `field-vocabulary.ts` name), but
don't make it unprompted. That's a separate, explicit ask.

If all blocks pass, go on.

---

## Step 3. Derive the sub-category

- **Category**: the Olivv category of the shared folder, as the
  `registry.category` value (`TOlivvCategory` in `upload-manifest.ts`: `Hero`,
  `Menu`, `Table booking`, …).
- **Name**: a short, human label for the shared content shape (not either
  block's own name), e.g. "4-Photo Instagram Grid". Propose one from what the
  shared fields represent; confirm with the user if it's not obvious.
  Each block's `registry.subCategory` references the sub-category by this name.
- **Slug**: kebab-case of the name, unique within the category.
- **Description**: one sentence on what the shared contract is for.
- **Common fields**: the verified shared set from Step 2. In
  `subcategories.ts` this is a list of field paths; for a singleton or a
  thin family it is the identity core (2 to 4 keys), never the whole key set
  (see the file's header comment, "WHY SINGLETONS EXIST").

For the hand-made form, the **Common fields (JSON)** box maps each field to
a type:

- `z.string()` → `"text"`
- a string that is clearly an asset URL (`src`, `imageSrc`, `videoSrc`, an
  object shaped `{ src, alt }`) → `"media"`
- `z.array(...)` → `"array"`. Note the item shape alongside it: the form has
  no nested-schema convention yet, so flag this as a judgement call.
- `z.boolean()` → `"boolean"`
- `z.number()` → `"number"`
- anything else (a genuinely shared multi-value enum) → flag it, don't guess

```json
{
  "heading": { "type": "text" },
  "headingAccent": { "type": "text" },
  "handle": { "type": "text" },
  "handleHref": { "type": "text" },
  "photos": { "type": "array" }
}
```

`scripts/lib/subcategory-fields.ts` (`commonFieldsPayload`) is what
`blocks:push` sends; compare against it if the two disagree.

---

## Step 4. Write it (only if the user agrees)

1. Add a `TSubcategoryDef` to `SUBCATEGORIES` in
   `src/projects/universal/subcategories.ts`: `category`, `slug`, `name`,
   `description`, `commonFields`, and `blocks` (the folder keys,
   `<category>/<name>`).
2. Set `subCategory: <name>` in the `registry:` section of each block's
   `meta.yaml`, then run `bun run blocks:generate`.
3. Check:

   ```bash
   bun run blocks:check-subcategories   # every member declares every commonFields path in panel.yaml
   bun test ./scripts                   # layout, names, registry fields
   ```

`blocks:check-subcategories` applies the backend's rule locally: Olivv
rejects a block version whose `panel.yaml` omits a `commonFields` path, and
it does so mid-upload, after the lineage exists.

---

## Step 5. Report

- The fields, plainly, ready to paste into the form if it's made by hand.
- Which blocks were verified as exact matches, and confirmation that no
  field was force-fitted.
- Any type mapping that was a judgement call (arrays, anything outside
  string, boolean, number).
- Whether `subcategories.ts` and the blocks' `registry.subCategory` were updated, and the check
  output.

Next step: `/push-blocks <category>/<name>… staging`. Its first step creates
the sub-category on that env if it doesn't exist yet
(`scripts/create-subcategories.ts`).
