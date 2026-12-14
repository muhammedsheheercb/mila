---
description: "Push library blocks to the Olivv registry on staging or production (sub-categories, lineage, hosted media, publish, verify) with bun run blocks:push, dry run first; never without the user asking"
argument-hint: "<selectors…> staging|production [--version x.y.z]"
---

# /push-blocks

Push blocks to the Olivv registry on **staging** or **production** — sub-categories,
lineage, hosted media, publish and verify — with one command.

Arguments: `$ARGUMENTS` — block selectors (a category folder such as `hero`,
or `category/name` such as `about/luxury-story-mosaic`) plus `production` /
`prod` / `staging`, and optionally `--version x.y.z`.

Templates (whole sites) are pushed separately with `bun run templates:push`;
see "Templates" at the end.

**Alternative — the registry console.** With `bun run dev` running, the same
pipeline is a UI at `http://localhost:5175/registry` (and the lab bar's
**Push…** in `/lab.html`): select blocks → Dry run → Push. Production unlocks
only after a dry run of the same plan in that dev-server session AND the typed
word `production`, and a real push re-syncs the mirror on its own (step 5's
`registry:sync`). Offer it when the user would rather click than read logs.
See `docs/olivv-lab.md`.

## Steps

1. **Parse the arguments.** Selectors are folders under
   `src/projects/universal/blocks/`: an Olivv category folder (`hero`,
   `menu`, …) pushes every block in it, `category/name` pushes one. The leaf
   folder is the block's Olivv registry name (layout and naming:
   `docs/block-standards.md` §1). If no environment was given, ask: staging
   or production. If no selectors were given, ask which blocks.
   `src/projects/tenents/` blocks are never pushed to the library.

2. **Check prerequisites** before touching the network:
   - every selected block has a `registry:` section in its `meta.yaml`
     (`docs/block-standards.md` §1; if not, run `/upload-block` for it
     first), and `bun run blocks:generate` has collected it into the upload
     manifest
   - the blocks are clean: `bun run blocks:lint-tokens <selectors…>` reports
     0 errors, and `bun run blocks:generate && bun run blocks:check` passes.
     Don't push a block that fails either; run the block checklist
     (`.claude/skills/block-checklist/SKILL.md`, or `/verify-block` for a
     whole category) on it first
   - no selected block was renamed after it was pushed. Olivv identifies a
     block by its registry name, so a renamed folder would create a duplicate
     block and strand every page pinned to the old one. The push refuses this
     on its own (`nameGuard` in `scripts/lib/blocks-fs.ts`, checked against
     `registry-mirror/<env>/local.json` before any network call); if it
     fires, rename the folder back rather than working around it
   - `git status` — the push sends the selected blocks' files as they are on
     disk, uncommitted edits included; say so if there are any. Also note
     uncommitted changes under `registry-mirror/`, so step 5's commit only
     carries this push
   - no registry bucket URL is hard-coded in a selected block
     (`olivv-backend-assets-…` / `foodo-one-dev-…`): media this repo ships
     stays a local `/assets/…` path (file under `public/assets/`), which the
     push hosts and rewrites per env
   - credentials exist for the environment: `.env.registry.<env>` (committed,
     shared) or `.env.<env>.local` (personal). If the script reports them
     missing, ask the user for `PUBLISH_EMAIL`, `PUBLISH_PASSWORD`,
     `PUBLISH_ADMIN_KEY`.

3. **Dry run first, always:**

   ```
   bun run blocks:push <selectors…> --env <env> --dry-run
   ```

   Summarise per step: sub-categories that would be created, blocks that would
   be created / reused and at which version (each block's line says
   `replace x.y.z in place` / `bump` / `create`), media files to upload to THIS
   env (and any missing under `public/` or refused by size or type). The end
   of the dry run lists its problems in two kinds:
   `clears on a real run` (an unknown sub-category step 1 creates, media the
   media step uploads) and `blocking` (anything else). A dry run with a
   blocking problem exits 1 — stop and fix it first.

4. **Real run.** For **production**, show the dry-run summary and get an
   explicit yes before running. Staging can go straight ahead.

   ```
   bun run blocks:push <selectors…> --env <env>
   ```

   It stops at the first failing step; every step is idempotent, so fix and
   re-run the same command.

   **Version policy.** Without `--version` each block takes the env's default
   from `VERSION_POLICY` in `scripts/lib/registry-env.ts` — today: replace
   the PUBLISHED version in place on BOTH envs, so `publishedVersion` never
   moves (`1.0.0` for a new lineage; an unpublished draft above the published
   version is left alone; a `locked` version is bumped, since a PATCH would
   423; a draft above a locked published version is refused as
   `needs --version` until you pass one). Pages pin
   `blockVersion` and the editor serves only `publishedVersion`, so a bump
   strands every existing placement in the editor. Pass a new `--version` only
   for a breaking props / panel change, a block nobody has placed yet, or when
   rollback history matters — and say so in the summary.

5. **Sync and commit the mirror.** There is no repoint step and no
   `hosted-media.json` any more: block files keep their local `/assets/…`
   paths and the push rewrites them to the env's hosted URLs inside the
   payload. A real push updates `registry-mirror/<env>/media.json` (hosted
   URLs for that env) and `registry-mirror/<env>/local.json` (`lastPush`).
   Refresh the rest of the mirror (IDs, versions, source hashes), then review
   and commit — only when the user asks to commit:

   ```
   bun run registry:sync --env <env> --only <selectors…>
   git diff registry-mirror
   git add registry-mirror && git commit -m "chore(registry): mirror <env> after pushing <selectors>"
   ```

   No block file should show up as changed after a push — if one does, stop
   and find out why.

6. **Report** one line per block from the Verify step (category, sub-category,
   published version, media all hosted) and any problems.

## What a push sends (and leaves alone)

- **Industries.** A block's `registry.industries` in meta.yaml (e.g. `[restaurants]`)
  is sent as Olivv filter levels, which are a hard filter: a tagged block is
  offered only to sites of that industry. An untagged block is offered to
  every industry. The rule for tagging is in `docs/block-standards.md` §1
  ("Industries").
- **Template bindings.** A push no longer sends `templateIds: []`, so links
  between a library block and Olivv templates set in Olivv are kept.
- **Media.** Local `/assets/…` paths are hosted per env and rewritten in the
  payload only (step 5). Keep `/assets/…` paths in `schema.ts` /
  `panel.yaml` (files under `public/assets/`); never paste a registry bucket
  URL into them.
- **Code.** Relative imports are stripped from `component.tsx` /
  `schema.ts` (the compiler concatenates both into one module, so
  `propsSchema` is already in scope; the `import` statement is the only
  thing it rejects), and `data.ts` is sent empty (the registry accepts only
  an empty file or `dataSchema` + `loader`). The files on disk are never
  modified. These two are why dragging a block folder into Olivv's "Import
  from folder" fails: always push through this command or the registry
  console.

## Templates

A whole converted site lives in
`src/projects/universal/templates/<site>/template.json` and refers to blocks
by registry name (`docs/templates.md`). Push its blocks with this command
first, then the template:

```
bun run templates:check
bun run blocks:check-contrast
bun run templates:push <site> --env staging --dry-run   # offline: exact payloads, lists missing blocks
bun run templates:push <site> --env staging             # draft template + pages
bun run templates:push <site> --env staging --publish   # also publish (needs every block published)
```

A template that already exists on Olivv but wasn't created from this repo is
refused unless `--adopt` is passed. Same production rule as blocks: dry run
first, explicit yes before a real production push.

## Reference

| env        | API base                                   | login                                                         |
| ---------- | ------------------------------------------ | ------------------------------------------------------------- |
| staging    | `https://api.one.staging.app.olivv.ai/api` | `/auth/login` on the API                                      |
| production | `https://api.olivv.ai/api`                 | `/auth/cookie/login` on `https://api.restaurant.app.olivv.ai` |

The individual steps (`blocks:create-subcategories`, `blocks:upload`,
`blocks:upload-media`, `blocks:verify-prod`) remain available on their own,
each with `--env`; see `scripts/push-blocks.ts` for the order and why it
matters. `blocks:upload-media --repoint` is now an offline preview of the
push-time rewrite and writes nothing. Backend media accepts only png / jpeg /
gif / webp / svg / mp4 / mov / webm / pdf — images ≤ 5 MB, others ≤ 25 MB.

Each env's hosted media lives in `registry-mirror/<env>/media.json`; staging's
started empty, so the first staging push of a block uploads its media there.
Verify flags any S3 URL that is not in THIS env's map (a cross-env leak).
`--events ndjson` adds machine-readable lines for tooling (schema in the
header of `scripts/push-blocks.ts`). The shared admin keys are tier `rwd`:
never issue a `DELETE` against the registry.
