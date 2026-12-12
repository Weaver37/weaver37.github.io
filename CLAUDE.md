# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal consulting landing page for Weaver37 (Giulio De Luise), served by GitHub Pages at https://weaver37.com (custom domain via `CNAME` — don't delete or rename that file). Pushing to `master` deploys the site.

## Development

Pure static site — no build step, no package manager, no tests, no framework. Three source files: `index.html`, `styles.css`, `script.js`.

To preview locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Architecture

- **Theming**: Dual light/dark theme driven by a `data-theme` attribute on `<html>` and CSS custom properties in `styles.css` (`:root` for light, `[data-theme="dark"]` overrides). Theme is persisted in `localStorage` and set by an inline `<head>` script in `index.html` before paint to avoid flash; `ThemeManager` in `script.js` handles toggling. New styles should use the existing CSS variables (`--bg-primary`, `--text-primary`, etc.) so both themes work automatically. `NavbarScroll` in `script.js` only toggles a `.scrolled` class; navbar appearance (including `--nav-bg`) lives entirely in `styles.css`.
- **JavaScript**: `script.js` is organized as small classes (ThemeManager, MobileNav, ScrollAnimations, ContactModal, ContactForm, etc.), all instantiated in a single `DOMContentLoaded` handler at the bottom of the file. New behavior should follow that pattern. In-page links are not intercepted: smooth scrolling and the navbar offset are CSS (`scroll-behavior` and `scroll-padding-top` on `html`).
- **Contact form**: Uses EmailJS (SDK loaded from CDN in `index.html`, pinned to an exact version with an `integrity` hash that must be recomputed on upgrade; public key initialized inline there; service/template IDs live in `ContactForm.sendEmail` in `script.js`). Client-side rate limiting (3 submissions/minute), input validation, and spam-pattern filtering are implemented in `ContactForm` — keep those intact when touching the form.
- **Brand mark**: the W37 logo comes from the Weaver37 GitHub org avatar. `weaver37-logo.jpg` is that square avatar as uploaded, used for the social preview. `w37-on-light.png` and `w37-on-dark.png` are the letters cut out on a transparent ground in each theme's `--text-primary`, shown 18px tall in the navbar and footer. `apple-touch-icon.png` and `favicon.ico` are derived from the same avatar.
- **External dependencies** are all CDN-loaded: Google Fonts (Inter + JetBrains Mono) and EmailJS. Icons are inline SVGs in `index.html` — no icon font dependency.

- **Published files**: `robots.txt` and `sitemap.xml` are served as-is. `_config.yml` keeps `CLAUDE.md`, `DESIGN.md` and `PRODUCT.md` out of the Jekyll build that GitHub Pages runs; add other working documents there.

## Design guidance

`DESIGN.md` documents the visual system (tokens in YAML front matter, rationale in prose) in Google's DESIGN.md format, which impeccable also reads. Read it before changing the look, and update it with `.impeccable/design.json` when tokens or components change. Check it with `npx @google/design.md lint DESIGN.md`; the four `orphaned-tokens` warnings for border colours are expected, because the format has no border property for components.

Skills in `.claude/skills/`: `impeccable` (design, critique, audit; `/impeccable <command>`), `make-interfaces-feel-better`, `web-design-guidelines` and `userinterface-wiki` (interface polish and review), `accessibility`, `best-practices`, `core-web-vitals`, `performance` and `seo` (web quality), `imagegen` (bitmap assets; written for Codex, its CLI path needs `OPENAI_API_KEY`), and `react-best-practices` (not applicable while the site is vanilla HTML/CSS/JS).

`.skills/premium-landing-designer-1.0.0/` contains a design skill (principles, conversion psychology, anti-patterns) — consult it when redesigning or adding landing-page sections. Its React/Tailwind implementation examples don't apply here; this site is vanilla HTML/CSS/JS.
