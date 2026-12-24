# Self-Healing Docs Checks

Modular checker system: each check is a self-contained module under this
directory with a shared runner interface — input is the site build output
(or source, per the open question below), output is pass/fail plus a
report. Adding a new check means adding a new module, not rewriting the
runner or existing checks.

Current modules:

- `link-checker/` — stale/broken link detection.
- `md-twin-checker/` — verifies every page has a Markdown twin
  (`<route>/index.md`) and alternate-link tag, part of the
  machine-readable content layer (AGENTS.md). Also verifies the hidden
  llms.txt directive at the top of each HTML page, the llms.txt
  directive line at the top of each twin, and that no twin still has a
  root-relative page link such as `](/about)`.
- `llms-txt-checker/` — verifies `llms.txt` matches the site's actual
  pages, as a safety net on top of its automatic regeneration. Each
  entry must be the page's absolute Markdown twin URL, and each one must
  resolve to a twin (and its HTML page) in `build/`.
- `site-health/` — daily check of the live, published site: uptime,
  broken links, Pa11y accessibility, and Lighthouse speed. Opens a
  GitHub issue when something fails.
- `kit-updates/` — weekly check for changes in the Docs That Work kit and
  the shared skills library. Opens a GitHub issue when there is something
  to review.

Backlog (not yet built): broken image references, heading-anchor drift.

See `AGENTS.md` → "Self-healing docs principle" for full context.
