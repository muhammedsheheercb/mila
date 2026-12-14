---
description: "Build a new block from a reference block in a working copy under src/projects/tenents/, add it to (or replace one on) a platform-console page, then drop the copy"
argument-hint: "<console link> [reference block and the changes wanted]"
---

<!-- Generated from workflows/olivv-block-builder-workflow.yml by `bun run workflow:install`. Edit the YAML, not this file. -->

# /olivv-block-builder-workflow

Design a new block (or change one) from a platform-console link and put it on the page: read the link, ask what is needed, build the block from a reference in a temporary working copy under `src/projects/tenents/`, add or replace it on the page, then drop the working copy (Olivv holds the block).

Arguments: `$ARGUMENTS` — the console link, plus (optionally) the reference block and the changes wanted, in the user's own words. Anything missing is asked for in step 3. Only the `/platform?…` query matters; the host and anything before `/platform` is ignored.

```
/olivv-block-builder-workflow http://localhost:5175/platform?env=staging&account=…&project=…&page=…
  make a new block like hero/3-page-steak-animation, but with …
```

## How the pieces fit

- **Where new blocks go.** Every NEW block is built in a working copy at `src/projects/tenents/blocks/<category>/<name>/`: project slug `tenents` (spelled exactly so), then `blocks/`, then the category folder, then the block's own folder. Create any missing folder (`tenents/`, `blocks/`, `<category>/`) as part of the build. NEVER create or edit anything under `src/projects/universal/`: that project holds the shipped reference blocks and is read-only for this workflow.
- **Tenant blocks live on Olivv, not in git.** `src/projects/tenents/blocks/` is gitignored (see `src/projects/tenents/README.md`). The working copy exists only until the block is on the page; then `bun run platform drop <folder>` deletes it. `drop` refuses unless Olivv holds exactly that code. To change the block later, pull it fresh with `/olivv-block-edit-workflow`. A block other sites could use belongs in the library instead (`/scaffold-block`); say so if the request sounds generic.
- A page is a list of **blocks**. A block is a folder of **6 files**: `component.tsx`, `schema.ts`, `styles.css`, `data.ts`, `meta.yaml`, `panel.yaml`. The rules are `docs/block-standards.md` (design tokens and readability pairing §3, files and responsive §4); the block checklist (`.claude/skills/block-checklist/SKILL.md`) is the pass/fail check every block goes through. The chapters in `foodo-docs/block-build/` are background; where they disagree, block-standards.md wins.
- `bun run platform …` talks to the same platform API the console uses, signed with `.env.platform.<env>.local`. No dev server and no browser needed. `bun run platform link <url>` gives `{ env, account, project, page }`; `bun run platform GET <path>` / `POST <path> '<json>'` call the API.
- A block in `tenents/` is sent to the platform with `--folder <its folder>` (it becomes the request's `upload` source, and the CLI also sends the folder as `localFolder`). After a successful insert / change the dev server links the returned `tcb_*` to that folder in `registry-mirror/<env>/tenant-blocks.json` (ids and hashes only), so the console shows the block as LOCAL with its push status; mention that file in the summary so the user can commit it. The working copy itself is never committed. Keep using `--folder` (the editor lab and `blocks:push` still read only `universal`).
- Writes to **production** are refused unless `--yes-production` is added. Never add it without the user's explicit yes in this conversation.
- Images and videos: a reference to `/assets/…` is resolved from `public/` when the block is sent, uploaded to the project's account library and rewritten to the hosted URL — no separate hosting step. Reusing the reference block's assets means keeping its `/assets/…` paths as they are.

## Steps

### 1. Read the link

Keep `env`, `account`, `project`, `page`. If `env` is `production`, say
so now and keep it in mind for step 8. If `GET /envs` shows that env as
`configured: false`, stop and tell the user which
`.env.platform.<env>.local` is missing.

```
bun run platform link "<url>"
```

### 2. Look at the page

Find the page by id. Show the user its blocks in order, numbered from 1,
with `blockId`, kind (`system` / `tenant`) and `instanceId`. When it
helps, name a block with
`GET /<env>/api/projects/<project>/blocks/<instanceId>` or
`GET /<env>/api/projects/<project>/pages/<page>/render`. Also show the
header and footer the page renders: its own (`chrome.header` /
`chrome.footer` on the page) or else the shared ones, if the structure
has them (they cannot be moved or removed; a page's own is set with
`bun run platform page header|footer`).

```
bun run platform GET /<env>/api/projects/<project>/pages
```

### 3. Ask what is needed

One `AskUserQuestion` call, not a chain. Skip any question the user already answered. The project is always `tenents`, so it is not asked.

1. **Reference block.** Which block to start from? Offer the one the user named, plus close matches from `bun run platform GET /local-blocks` (`key` is `category/name` for the `universal` library, `<project>:category/name` for working copies and business folders). A tenant block that is only on Olivv (a `tcb_*` on some page) can be the reference too. Pull it first (`bun run platform pull '<its Copy info>' --to <scratchpad>/ref-<name>`) and read it there. Other for a different one.
2. **What changes.** Layout, copy, colours, fonts, animation, sections added or removed. If the user gave a list, restate it as a checklist and confirm.
3. **Name and category** of the new block (kebab-case). The block will be created at `src/projects/tenents/blocks/<category>/<name>/`. Default category: the reference's.
4. **Assets.** Keep the reference's images and videos (default), or use other files or URLs? New local files are copied into `public/assets/tenents/<category>/<name>/`; remote URLs are used as given.

Placement is asked in step 7, after the block exists, so the user can judge it first.

### 4. Build the block

1. Read all 6 files of the reference, and `docs/block-standards.md`
   before writing (plus `foodo-docs/block-build/09-motion-and-scroll.md`
   for scroll or animated blocks).
2. Target folder: `src/projects/tenents/blocks/<category>/<name>/`.
   Create the missing parent folders. If the target already exists, it
   is a working copy someone left behind: run
   `bun run platform drop <folder>`, which deletes it only when Olivv
   already holds that code. If it refuses, stop and ask the user.
3. Copy the reference's 6 files into the target, then apply the requested
   changes. Never touch the reference. In `meta.yaml` set a NEW real id:
   `blk_` + a freshly generated 26-character ULID (never a slug like
   `blk_hero_my_block`; the reference's slug id is not a model to copy),
   plus `name`, `label`, `description`; keep `status: draft`; set
   `preview.layout` to `natural` (the spec allows only `constrained` or
   `natural`; the reference's `full-bleed` is invalid). In
   `panel.yaml` set `blockId` to the same id. Every editable thing in
   `component.tsx` needs a matching `schema.ts` field and `panel.yaml`
   control with the same default — change all of them together.
4. Assets: if reusing the reference's media, keep its `/assets/…` paths
   untouched (the pre-flight will list them as "will-upload"). Otherwise
   copy new files into `public/assets/tenents/<category>/<name>/` and
   reference them as `/assets/tenents/<category>/<name>/<file>`. Never
   hard-code a registry bucket URL (`olivv-backend-assets-…`,
   `foodo-one-dev-…`).
5. Follow `docs/block-standards.md` and the block checklist from the
   start, so step 5 finds nothing: every colour and font is
   `var(--token, <design value>)` (every contract token has a fallback),
   and text uses the foreground paired with its surface (§3); no font
   `@import` / `<link>` / `@font-face` in the block; `data.ts` is
   `export default {};` (the upload drops it); layout breakpoints are
   container queries (`container-type: inline-size` + `@container`, or
   Tailwind's `@container` with `@2xl:`/`@5xl:`), never
   `sm:`/`md:`/`lg:`, because the editor canvas resizes the container,
   not the window; only one `h1` per block; no `window` scroll
   listeners; motion respects reduced motion; links and images go
   through `useHost()` (`Link`, `Image`) with the native tag only as the
   null fallback (`HostLink` takes no inline `style`, so pass colours as
   private `--blk-*` variables on a wrapper); image defaults are
   `/assets/…` paths (step 4) or hosted URLs, and each `imagePicker` is
   followed by an alt-text field and carries a `help:` note; a colour
   prop defaults to `''`, falls back to a token in the component, and
   uses `widget: color` (`themeToken` is only for `--token` overrides
   and does not edit props); every `panel.yaml` path exists in
   `schema.ts` with the same default.

### 5. Verify

Run the block checklist (`.claude/skills/block-checklist/SKILL.md`) on
`tenents:<category>/<name>`, every step, and fix every violation. Its
automated checks for a tenant copy are below; only this block's type
errors matter (the repo has pre-existing type errors elsewhere).

```
bun run blocks:generate
pnpm exec tsc -b --noEmit 2>&1 | grep "tenents/blocks/<category>/<name>"   # no output = clean
```

The editor lab does not list `tenents` blocks, so the first look at the block is on the page itself (step 9), not in the lab.

### 6. Pre-flight

Nothing is saved by this call; it compiles and checks the block for the page's project. Fix anything it reports and re-run until it is clean. Report the media it says would be uploaded.

```
bun run platform POST /<env>/preflight '{"projectId":"<project>"}' --folder src/projects/tenents/blocks/<category>/<name>
```

### 7. Ask where it goes

One `AskUserQuestion` call. Show the numbered block list from step 2 again, then ask:

1. **Add new, or replace?** _Add new_ → after which block? (a number, or "at the top" / "at the end"). _Replace_ → which block? (a number).

Skip this question when the user already said where (for example "add it as the latest block" means at the end); still confirm back in one line before writing: "Add `<name>` after block 3 (`<blockId>`) on page `<slug>` in `<env>`" or "Replace block 2 …".

### 8. Apply

If `env` is `production`: get an explicit yes first and add `--yes-production`. On staging go ahead once step 7 is confirmed. `position` is the 0-based index to insert at (after block _N_ → `N`; top → `0`; end → omit `position`).

**Add:**

```
bun run platform POST /<env>/insert '{"projectId":"<project>","pageId":"<page>","position":<n>,"name":"<label>"}' --folder src/projects/tenents/blocks/<category>/<name>
```

**Replace (instanceId of the chosen block):**

```
bun run platform POST /<env>/change '{"projectId":"<project>","instanceId":"<instanceId>","name":"<label>"}' --folder src/projects/tenents/blocks/<category>/<name>
```

Report the result: the new `instanceId`, and the media outcomes (uploaded, reused, failed). A field-level error (`fields`) is fixed in the block and re-run from step 5. Every call is safe to repeat except `insert`, which adds another copy — check the page (step 9) before re-running it.

### 9. Check

Re-read the page structure (step 2's command) and confirm the block is at the chosen position. Give the user the console link to look at it: `http://localhost:5175/platform?env=<env>&account=<account>&project=<project>&page=<page>`. Sharing the block through the registry (`/upload-block`, `/push-blocks`) works on `universal` blocks only, so it is out of scope here; do not start it unasked.

### 10. Recompile the page and refresh the editor

A write makes a new project version on the backend of `<env>`. The editor
only shows it once it has loaded that version from the SAME backend, so
after every insert or change:

1. **Recompile check.** Render the page on the server; this compiles every
   block on it. The new block's entry must be present with no `error`:
   if it has one, fix the block and re-run from step 5.
2. **Which backend does the editor read?** Open
   `../olivv-frontend/.env.local` (it overrides `.env.development`) and
   read `VITE_API_BASE_URL`. If it is `http://localhost:…`, the editor is
   showing a LOCAL database that never receives writes made to
   staging or production, so the new block will not appear there; tell the
   user, and do not edit their frontend config unasked. If it points at
   the same API as `<env>` (for staging: `https://api.one.staging.app.olivv.ai/api`),
   continue.
3. **Refresh.** Tell the user to hard-reload
   `http://localhost:5173/editor/<project>` (Cmd+Shift+R). A tab that was
   open before the write still holds the older version, and saving from
   it can conflict with the new one.

```
bun run platform GET /<env>/api/projects/<project>/pages/<page>/render
```

### 11. Drop the working copy

Once the render check is clean, Olivv holds the block and the working
copy goes. `drop` deletes the folder (and any media staged for it under
`public/assets/tenents/<category>/<name>/`, already uploaded to the
account library) and regenerates the block registry. It refuses when
the folder no longer matches what was sent: show the user the
difference and ask whether to send it (step 8 again) or discard it.

```
bun run platform drop src/projects/tenents/blocks/<category>/<name>
```

## Rules

- New blocks go in `src/projects/tenents/blocks/<category>/<name>/` and nowhere else. Never write under `src/projects/universal/`.
- The working copy is dropped once the block is on the page. Never commit it.
- Ask when a requirement is unclear; do not guess a placement the user did not state.
- One question call per decision point (step 3, step 7) — not one at a time.
- Don't edit the reference block; always make a new one.
- Don't commit or push unless the user asks. If asked, commit messages carry no co-author trailer (a hook enforces it).
