---
description: 'Change one widget of a platform-console project (headline, button, colours, font, pages, schedule, on/off) from the info its card''s "Copy info" button copies'
argument-hint: "<widget YAML from Copy info> <what to change>"
---

<!-- Generated from workflows/olivv-widget-edit-workflow.yml by `bun run workflow:install`. Edit the YAML, not this file. -->

# /olivv-widget-edit-workflow

Change one widget of a live Olivv project: read it from the console's widget **Copy info** YAML, map the request onto the widget's own options and content keys, show before → after, and after a go-ahead save it to the project's **draft**. Nothing goes live until the user explicitly says to publish.

Arguments: `$ARGUMENTS` — the YAML a widget card's **Copy info** copies (env, accountId, projectId, widget, editorUrl), followed by what to change, in the user's own words. If the YAML is missing, ask for it: in `http://localhost:5175/platform?…` open the project's **Widgets** tab and click **Copy info** on the widget's card. A block slot's Copy info (it has `slot:` and `block:`) is the wrong one; that is `/olivv-block-edit-workflow`.

```
/olivv-widget-edit-workflow
  env: "staging"
  accountId: "01KSWNGE3HEJ1ZK4WS7DEJGVDM"
  projectId: "01M5W2KRRKQSSD97C1WB9S1SPN"
  widget:
    instanceId: "01M70W000000000000000000A1"
    type: "announcement-bar"
    template: "Classic bar"
    …
  make the headline 'Christmas menu' and the button gold
```

## How the pieces fit

- A **widget** is a site-wide (`scope: site`: bars, popups, floating buttons) or page (`scope: page`, with `pageSlug`) element of a project. It has a **template** (`blockId`), a **status** (`active` / `paused` in the draft), its **content** (texts, links, items), its **design** (colours, font, size, corners …) and its **widget** settings (pages, devices, schedule, triggers). Every editable thing is an **option** with a dotted `key` (`content.title`, `design.accentColor`, `widget.targeting.pages`, `widget.schedule.startAt`) and a `kind`.
- `bun run platform widgets …` uses the same signed platform API as the console (`.env.platform.<env>.local`); no dev server or browser is needed. The widget commands take the YAML itself (quoted) or a file holding it. `get` reads; `set`, `template`, `delete`, `duplicate`, `pause`, `resume`, `add` and `publish` write.
- **Edits save to the draft.** `set` sends a PATCH of only what changes: objects are deep-merged, **arrays are replaced** (send the whole list), `null` resets a value to its default. A 400 names each key that is wrong (`fields`); nothing is saved then. The server picks readable text colours for a new background itself, and keeps one top bar at a time.
- **Live, at once:** `pause` / `resume` act on the live site immediately (no publish). **Publish** puts the project's whole draft live — every widget edit and any other unpublished editor change — so it is never run without an explicit yes.
- Writes to **production** are refused unless `--yes-production` is added. Never add it without the user's explicit yes in this conversation.

## Steps

### 1. Read the widget

Prints `widget` (type, template, placement, scope, page, status,
`editorUrl`), `values` (status, content, design, widget) and `options`:
every option as `{ group, key, label, kind, value, choices?, min?,
max?, step?, help? }`. **Exit code 4 / non-empty `drift`** means the
widget changed since the YAML was copied (deleted, another type,
another account, moved page): stop, show the drift lines, and ask for a
fresh **Copy info**. A `notes` line (e.g. another template) is fine;
mention it. If `env` is `production`, say so now.

```
bun run platform widgets get '<the YAML>'
```

### 2. Map the request onto options

For each thing the user asked for, find the option by its `label`,
`key` or current `value` (when the user quotes the text they see), and
build the new value in the option's format:

| kind                | value                                                                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `text` / `textarea` | a string; `null` resets it                                                                                                               |
| `color`             | `#rrggbb`; a named colour ("gold") becomes a hex, preferring one of `choices` when one matches (gold ≈ `#c9a227`); `null` = site default |
| `choice`            | one of `choices`; `''` (e.g. Font "Site fonts") is sent as `null`                                                                        |
| `number`            | within `min`–`max`, a multiple of `step`                                                                                                 |
| `toggle`            | `true` / `false`                                                                                                                         |
| `datetime`          | ISO with offset, `2026-12-01T09:00:00+00:00`, in the widget's timezone when the user says a local time                                   |
| `pages`             | `"all"`, `{ "include": ["menu"] }` or `{ "exclude": ["contact"] }` (page slugs)                                                          |
| `devices`           | `["mobile", "desktop"]` (at least one)                                                                                                   |
| `list` / `image`    | the whole new list / an image URL                                                                                                        |

Turning the widget on or off for the next publish is the `status` key
(`active` / `paused`); stopping or restarting it on the live site now
is `pause` / `resume`. Another look of the same widget type is a
template switch: `bun run platform widgets catalogue '<the YAML>'`
lists the type's templates; switching can change the content keys.

When it is unclear which option the user means (e.g. two headings),
ask with ONE `AskUserQuestion` quoting the candidate options and their
current values. A request no option covers (layout, animation, new
fields) is not a widget edit: say so and point to **Open in editor**
(`editorUrl`).

### 3. Show before → after and ask

Show a table of every key that changes: label, key, current value →
new value. Then ask for a go-ahead (one line is enough on staging; on
production an explicit yes, and say it will run with
`--yes-production`). Do not write before the answer.

### 4. Apply

Add `--yes-production` only on production, after the explicit yes. `set` prints `changes`, each `{ key, before, after }`. A 400 lists the wrong keys under the error (fix the value and re-run, nothing was saved); a 409 means the widget changed meanwhile (re-read and re-map); a **423** `project locked by <email>` means that person has the editor open on the project: nothing was saved, ask them to close it, then re-run.

**Options and content (one PATCH):**

```
bun run platform widgets set '<the YAML>' '{"content":{"title":"Christmas menu"},"design":{"accentColor":"#c9a227"}}'
```

**Other writes, only when asked:**

```
bun run platform widgets template '<the YAML>' <blockId>
bun run platform widgets pause '<the YAML>'      # or resume: live, at once
bun run platform widgets duplicate '<the YAML>'  # the copy starts paused
bun run platform widgets delete '<the YAML>'     # leaves the live site at the next publish
```

### 5. Re-read

Every changed key must show its new value; report them. After a
template switch the YAML is stale (`notes`): say so. Remind the user
the change is in the **draft**: the live site shows it after a publish.
Offer to publish; never publish on your own.

```
bun run platform widgets get '<the YAML>'
```

### 6. Publish (only on an explicit yes)

Only after the user explicitly says to publish in this conversation (on
production: an explicit yes to publishing production, and
`--yes-production`). Say first that publishing puts the project's whole
draft live, other unpublished editor edits included. `--wait` follows
the job until it ends (`status` `succeeded` or `failed`); without it,
`bun run platform widgets job '<the YAML>' <jobId>` reads it later.
Then tell the user to check the live site and the console
(`http://localhost:5175/platform?env=<env>&account=<accountId>&project=<projectId>&view=widgets`).

```
bun run platform widgets publish '<the YAML>' --wait
```

## Rules

- Change only the widget in the YAML. Never touch other widgets, pages or blocks.
- Show before → after and get a go-ahead before every write.
- Never publish without the user's explicit yes in this conversation; edits stay in the draft until then.
- Production writes (set, template, pause, resume, duplicate, delete, add, publish) need the user's explicit yes and `--yes-production`.
- Never write under `src/projects/universal/`; a widget edit changes no repo files.
- Don't commit or push unless the user asks. If asked, commit messages carry no co-author trailer (a hook enforces it).
