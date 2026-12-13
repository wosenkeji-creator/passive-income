# Dashboard reuse survey

## Checked candidates

- Existing `Projects/Research-and-Experiments/daily-money/` dashboard (`index.html`, `app.js`, `styles.css`, `server.py`): reusable visual conventions, metric/filter patterns, and local-first approach; rejected as a direct dependency because its domain model is public bounty/technical opportunity review (review queue, approval, work packets), while this dashboard needs project WIP, blocker ownership, human gates, income, and next action. Harness inventory also marks it `inventory_only` with missing verification, so it is not treated as an executable income system.
- Existing `STATUS.md` and product `LOG.md` files: retained as source-of-truth inputs, but they are Markdown ledgers rather than an interactive status surface.
- Existing `rapid_root.html` and `tmp_rapid.html`: RapidAPI documentation captures, not project-state UI; reusing their markup would add unrelated vendor styles and data.
- Harness status schemas and evidence files: useful for audit state, but they do not provide a user-facing project dashboard.
- External dashboard libraries: not needed for this small, offline snapshot; adding a runtime dependency would reduce portability and create a maintenance surface.

## Decision

Use a self-contained HTML/CSS/JavaScript dashboard with embedded, manually refreshed data derived from the authoritative project ledgers. This is the smallest maintainable option for the current two-project WIP limit, while reusing the existing dashboard's proven interaction pattern without importing its unrelated opportunity semantics. A future auto-refresh version should read `STATUS.md` and decision files through a local parser rather than introducing a third-party dashboard service.
