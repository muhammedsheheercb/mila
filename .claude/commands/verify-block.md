---
description: "Audit one block, a whole category or every block a template uses against docs/block-standards.md, fix every violation in place, and report"
argument-hint: "<category/name | category | template:<site> | tenents:category/name>"
---

# /verify-block

Audit existing blocks with the block checklist
(`.claude/skills/block-checklist/SKILL.md`), fix every violation in place,
then report. The checklist is the same one every block-building command
ends with; this command runs it on demand and over many blocks at once.

`docs/block-standards.md` is the rulebook. Where an older doc
(`foodo-docs/block-build/*`) disagrees with it, **block-standards.md wins**.

---

## Usage

```
/verify-block hero/ritual-scroll-hero              # one library block (universal:hero/ritual-scroll-hero also works)
/verify-block hero                                 # every block in a category folder
/verify-block template:<site>                      # every block a template uses (src/projects/universal/templates/<site>/template.json)
/verify-block tenents:<category>/<name>            # a tenant working copy under src/projects/tenents/ (pulled or new, gitignored)
/verify-block                                      # no argument: ask which
```

If no argument is given, ask: "Which block should I verify? (e.g.
`hero/ritual-scroll-hero`, a category such as `hero`, or `template:<site>`)"

## Steps

1. **Resolve the selection** to block folders.
   - For `template:<site>`, resolve each `block` name (and `chrome.header` /
     `chrome.footer`) to its folder with
     `ls -d src/projects/universal/blocks/*/<name>`.
2. **Run the automated checks once over the whole selection** (checklist
   step 3 with every selector at once), e.g.
   `bun run blocks:lint-tokens hero --warnings`.
   - For a template, also run `bun run templates:check <site>` and
     `bun run blocks:check-contrast <site>`.
3. **For each block, run the block checklist in full**: steps 1 to 6, every
   section of step 4. Fix in place; report placement problems and anything
   that would change the block's own design instead of changing it.
4. **Report.** One line per block (`✓ hero/x` or `FIXED 3 · hero/y`), the
n
   the checklist's report for each block that needed fixes, then the
   browser and registry checks to run next (checklist step 7).
