# CSS Consolidation

This repository now uses a layered, single-bundle CSS architecture for the app UI.

## What's changed
- Replaced three legacy files with one bundle:
  - legacy: `futuristic-framework.css`, `base.css`, `enhanced-ui.css`
  - new layered sources: `design-tokens.css`, `base-reset.css`, `components.css`, `utilities.css` (imported by `main.css`)
  - built output: `main.min.css`
- Centralized all CSS custom properties in `design-tokens.css` under `@layer tokens`.
- Introduced cascade layers to control specificity: `@layer tokens, base, components, utilities, overrides`.
- Unified duplicated components:
  - `.form-control` and `.form-futuristic` styles consolidated under components
  - `.alert*` variants centralized
  - `.footer` is now single-source under components
  - `.skip-link` and helpers live in utilities
- Kept class names used in templates/JS (e.g., `.nav-link-futuristic`, `.btn-futuristic`, `.ripple-effect`).

## Files
- workshop_app/static/workshop_app/css/
  - design-tokens.css (tokens)
  - base-reset.css (reset and element defaults)
  - components.css (navbar, buttons, forms, tables, alerts, footer)
  - utilities.css (spacing/layout utilities, ripple, skip-link, a11y)
  - main.css (imports the above with layer order)
  - main.min.css (built output)
  - base.css.backup, futuristic-framework.css.backup, enhanced-ui.css.backup (kept for rollback)

## Build
Requires Node 18+ and npm.

- Install deps:
  - `npm install`
- Build bundle:
  - `npm run build:css`
- Watch during development (optional):
  - `npm run watch:css`

The bundle is written to `workshop_app/static/workshop_app/css/main.min.css`.

## Template change
- `workshop_app/templates/workshop_app/base.html` now loads only:
  - `{% static 'workshop_app/css/main.min.css' %}`
- Any per-page CSS imports referring to legacy files were removed or should be removed.

## Testing checklist
- Navbar scroll/hide shows correctly (`.scrolled`, `.navbar-hidden`, `.navbar-visible`).
- Buttons and ripple effects work.
- Forms: consistent `.form-control` focus, placeholder, spacing.
- Alerts: info/success/warning/danger variants look consistent.
- Footer: consistent on all pages.
- Skip link visible on tab focus.

## Rollback
If needed, rename the backups back to their original names and switch the template to include them again. Prefer fixing gaps in the new layered files instead.
