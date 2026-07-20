---
amark-id: FE-AMARK-WEB
amark-kind: frontend
amark-text: The Architecture Markup landing page, as static files for GitHub Pages.
amark-owner: wolfberry-ab
amark-lifecycle: active
amark-technology: html, css, github-pages
---

# Architecture Markup website

The landing page for Architecture Markup (AMARK) and the `amark` reference CLI,
as static files for GitHub Pages.

> **This repository is generated.** A workflow in the private
> `architecture-markup/web-internal` repository mirrors its `src/` here. The
> next publish overwrites edits made here, so change the source instead.

Plain static files, no build step and no dependencies:

- `index.html`: the single-page site
- `styles.css`: all styling (design tokens at the top)
- `site.js`: keyboard-accessible example tabs, and every example stays visible without JavaScript
- `favicon.svg`: site icon
- `LICENSE`: MIT licence
- `.nojekyll`: tells GitHub Pages to serve files as-is
- `.github/workflows/pages.yml`: the Pages deployment, owned by this repository, not mirrored

## Preview locally

```bash
python -m http.server 8000
```
