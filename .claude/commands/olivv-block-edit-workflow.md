---
description: 'Change one block on a platform-console page (text, images, links, layout, styles) from the slot info the console''s "Copy info" button copies'
argument-hint: "<slot YAML from Copy info> <what to change>"
---

<!-- Generated from workflows/olivv-block-edit-workflow.yml by `bun run workflow:install`. Edit the YAML, not this file. -->

# /olivv-block-edit-workflow

Change one block slot on a page: read the slot from the console's **Copy info** YAML, decide whether the request is a **content** edit (the slot's props: text, images, links, toggles, list items) or a **code** edit (layout, styles, animation, new fields), apply it to that slot only, and check the page.

Arguments: `$ARGUMENTS` — the YAML the console's **Copy info** button copies (env, accountId, projectId, page, slot, block, usage), followed by what to change, in the user's own words. If the YAML is missing, ask for it: in `http://localhost:5175/platform?…`, the block list's **Copy info** on the block's row.

```
/olivv-block-edit-workflow
  env: "staging"
  projectId: "01M5W2KRRKQSSD97C1WB9S1SPN"
  slot:
    instanceId: "01M60W8K7GPH4VR1287FP8EC9C"
  block:
    id: "tcb_01M60W8K3G6SB6DGFD6MX75ATK"
    kind: "tenant"
  …
  change the first heading to "Fire & Honey" and the button to "Book a table"
```

## How the pieces fit

- A page is a list of **slots**. Each slot has an `instanceId` (unique in the project) and renders one **block**: a system block (`blk_*`, Olivv's shared library, never modified) or a tenant block (`tcb_*`, this account's own). The slot's **props** are its content and belong to that slot alone. A tenant block's **code** can be shared by several slots: `usage.count` in the YAML says how many.
- `bun run platform …` talks to the same platform API the console uses, signed with `.env.platform.<env>.local`. No dev server or browser needed. The slot commands take the YAML itself (quoted) or a file holding it: `slot` (read), `pull` (block code into a folder), `media` (files into the account's library). `POST /<env>/props` and `POST /<env>/change` write.
- **Content edit** — `POST /<env>/props` sends only the fields that change. Objects are deep-merged; arrays (lists of items) are replaced, so send the whole list; `null` clears a field. Every key must be a field of the block, keeping its type (text stays text, a list stays a list). The code is untouched: a system block stays a system block, a shared tenant block stays shared. Saved like an editor save (editing lock, version check, History).
- **Tenant code lives on Olivv, not in git.** A code edit works on a temporary **working copy**: `pull` writes the live block into `src/projects/tenents/blocks/<category>/<name>/` (gitignored), putting back the `./schema` imports the push removed, and records the baseline (live fingerprint, revision, source hash) in `registry-mirror/<env>/tenant-blocks.json`. The copy is edited under the block rules (`docs/block-standards.md`, the block checklist), sent back with `POST /<env>/change … --folder <dir>` (which records the new baseline), then deleted with `bun run platform drop <dir>`. Never keep or commit a working copy.
- **Code edit** — a system block is never modified: the change bakes a NEW tenant block and puts it in this slot (Replace). A tenant block is updated in place (every slot using it) unless `"onlyThisSlot":true`, which gives this slot its own copy. If the live tenant block changed after the pull (someone edited it in the console or editor), `change` refuses with **409 `remote-edited`** rather than overwrite their work.
- Writes to **production** (`props`, `change`, `media`, …) are refused unless `--yes-production` is added. Never add it without the user's explicit yes in this conversation.

## Steps

### 1. Read the slot

Prints the live slot: `location`, `blockId`, `kind`, every current
`props` value, and `drift`. **Exit code 4 / non-empty `drift`** means
the slot changed since the YAML was copied (another block in it, moved
page, other account): stop, show the drift lines, and ask for a fresh
**Copy info**. A `marker` (e.g. `FEATURE_PAGE`) has no content or code
to change; say so and stop. If `env` is `production`, say so now.

```
bun run platform slot '<the YAML>'
```

### 2. Sort the request

Map each thing the user asked for to the current `props`:

- **Content** — it is a value already in `props` (or a field the block
  defines): headings, body text, button labels and links, image / video
  URLs and alt text, colours stored as props, show / hide toggles, list
  items (menu items, slides, stats). Find the field by its current
  value when the user quotes the text they see.
- **Code** — no prop holds it: layout, spacing, fonts, CSS, animation,
  a new section or field, behaviour.

A request can be both; do the content part as a content edit and the
rest as a code edit. When it is unclear which field the user means
(e.g. three headings), ask with ONE `AskUserQuestion`, quoting the
candidate fields and their current values.

### 3. Content — prepare the edit

Build the `props` object with ONLY the fields that change. A list is
sent whole (copy the current list, change the item). For a **new image
or video file** the user gives, upload it first and use the returned
`url` (it is de-duplicated by SHA-256, so re-running is safe); a remote
URL the user gives is used as is.

Show a before → after table of every field that changes, then ask for a
go-ahead (one line is enough on staging; an explicit yes on production).

**Only for a new local image / video:**

```
bun run platform media '<the YAML>' <path/to/file.jpg>
```

### 4. Content — apply

`data.changed` lists the fields that changed and `data.project.currentVersion` the new project version. A 400 with `fields` names each field that is not a field of the block or has the wrong type: fix the payload and re-run (nothing was saved). An empty `changed` means the values were already set; nothing was saved. Then go to **Check**.

```
bun run platform POST /<env>/props '{"projectId":"<projectId>","instanceId":"<instanceId>","props":{<changed fields>}}'
```

### 5. Code — pull the block

The first pull is an untouched copy for the diff in the next step (and
the way back if the change has to be undone); the second is the working
copy to edit, `src/projects/tenents/blocks/<category>/<name>/`. If that
folder already exists, it is a working copy someone left behind: run
`bun run platform drop <folder>`. It deletes the folder only when Olivv
already holds that code. If it refuses (edits that were never sent),
stop and ask the user whether to send them, discard them or use
another folder (`--to`). For a **system block**
the result becomes a NEW tenant block, so in the working copy set
`meta.yaml` `id` to `blk_` + a fresh 26-character ULID, and `panel.yaml`
`blockId` to the same. For a tenant block keep both as pulled.

Edit the working copy under `docs/block-standards.md` (the chapters in
`foodo-docs/block-build/` are background; block-standards.md wins where
they disagree). Any colour or font you add or change is
`var(--token, <value>)` with text on the foreground paired with its
surface; responsive changes use container queries. Every editable thing
in `component.tsx` needs a matching `schema.ts` field and `panel.yaml`
control with the same default. Keep `/assets/…` paths and hosted URLs
as they are unless the request is about them.

```
bun run platform pull '<the YAML>' --to <scratchpad>/original-<instanceId>
bun run platform pull '<the YAML>'
```

### 6. Code — verify and pre-flight

Run the block checklist (`.claude/skills/block-checklist/SKILL.md`) on
`tenents:<category>/<name>` (a small edit: its automated checks, the
sections the edit touches and the cross-file check) and fix every
violation; only this block's type errors matter (the repo has
pre-existing ones).
The pre-flight saves nothing; fix what it reports and re-run until it
is clean. Then show the user `diff -ru <original> <working copy>`.

```
bun run blocks:generate
pnpm exec tsc -b --noEmit 2>&1 | grep "tenents/blocks/<category>/<name>"   # no output = clean
bun run platform POST /<env>/preflight '{"projectId":"<projectId>"}' --folder src/projects/tenents/blocks/<category>/<name>
```

### 7. Code — ask the scope

Skip for a system block (it is always Replace for this slot only). For a tenant block with `usage.count` > 1, one `AskUserQuestion`:

1. **Which placements?** _Only this placement_ (a copy of the block takes this slot; the others keep the current code) or _Update everywhere_ (all `usage.count` placements, listed from `usage.otherSlots`).

Confirm back in one line before writing, e.g. "Update `<name>` in slot `<instanceId>` on page `<slug>` only, in `<env>`".

### 8. Code — apply

`data.action` is `replaced` (system → new tenant block), `updated`
(tenant block in place) or `forked` (this slot's own copy). Report it
with the block id and the media outcomes. A field-level error is fixed
in the folder and re-run from the verify step.

**409 `remote-edited`**: the live block changed after your pull, and
nothing was saved. Pull it again into another folder (`--to <scratchpad>/live-<instanceId>`),
show the user what changed live (`diff -ru <original> <live>`), carry
their edit onto the new code in the working copy, and verify again.
Send `"overwrite": true` only if the user explicitly says to replace
the newer live code.

**System block, or tenant block everywhere:**

```
bun run platform POST /<env>/change '{"projectId":"<projectId>","instanceId":"<instanceId>","name":"<label>"}' --folder src/projects/tenents/blocks/<category>/<name>
```

**Tenant block, only this placement:**

```
bun run platform POST /<env>/change '{"projectId":"<projectId>","instanceId":"<instanceId>","name":"<label>","onlyThisSlot":true}' --folder src/projects/tenents/blocks/<category>/<name>
```

### 9. Check

The slot must show the new values (content) or the new block id (a
Replace or fork changes `blockId`, so `drift` is expected then, and
the user's YAML is now stale; say so). The render's entry for this slot
must have no `error`; if it has one, fix and re-apply.

Then tell the user: open
`http://localhost:5175/platform?env=<env>&account=<accountId>&project=<projectId>&page=<pageId>`
to see it, and hard-reload any editor tab on this project
(`http://localhost:5173/editor/<projectId>`, Cmd+Shift+R) before
editing there: a tab opened before the write holds the older version.

```
bun run platform slot '<the YAML>'
bun run platform GET /<env>/api/projects/<projectId>/pages/<pageId>/render
```

### 10. Code — drop the working copy

Olivv now holds the code, so the working copy goes. `drop` deletes it
only when it matches what was just sent, and regenerates the block
registry. If it refuses, the folder changed after the write: show the
user what's left (`diff -ru`) and ask whether to send it or discard it.
Skip this step for a content-only edit (nothing was pulled).

```
bun run platform drop src/projects/tenents/blocks/<category>/<name>
```

## Rules

- Change only the slot in the YAML. Never touch other slots, pages or blocks.
- Prefer a content edit whenever a prop holds the thing to change; it never creates a block.
- Never modify a system block, and never write under `src/projects/universal/`.
- Tenant code is pulled fresh for every code edit and dropped after it. Never edit an old working copy, and never commit one.
- Never send `"overwrite": true` without the user's explicit yes. A 409 `remote-edited` means someone else's live edit would be lost.
- Show before → after (content) or the diff (code) and get a go-ahead before every write.
- Production writes need the user's explicit yes and `--yes-production`.
- Don't commit or push unless the user asks. If asked, commit messages carry no co-author trailer (a hook enforces it).
