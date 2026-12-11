# AGENTS.md

## Scope

Static personal website for Elizat Nurdymbek (KBTU, Information Systems). Plain HTML + CSS + vanilla JavaScript only. No frameworks, no npm, no build step, no backend, no database, no login. Deployable as-is to any static host.

## Structure

- Six pages in the root: `index.html`, `about.html`, `projects.html`, `interests.html`, `contact.html`, `privacy.html`. All share the same header (menu + KK | RU | EN switch), skip link and footer.
- `css/style.css` — single stylesheet, mobile first, one accent colour (mountain green #2c6e49), system fonts, inline SVG icons only.
- `js/i18n.js` — loads `lang/{kk,ru,en}.json`, applies texts to `[data-i18n]` / `[data-i18n-placeholder]` / `[data-i18n-aria]` nodes, sets `<html lang>`, updates title + meta description, handles the mobile menu and the language switch. Exposes `window.siteI18n`.
- `js/form.js` — demo contact form validation (name >= 2 chars, message >= 10 chars); error/success texts come from the JSON files.
- `lang/*.json` — every user-visible string in Kazakh, Russian and English. Pages must not contain user-facing texts directly; add a `data-i18n` key and entries in all three files. Page titles and meta descriptions live under the page key (`"home": { "title", "metaDesc" }`).

## Conventions

- Keep ASCII quotes and UTF-8 encoding; Kazakh letters (ә ғ қ ң ө ұ ү һ і) must survive round-trips.
- localStorage access only inside try/catch. Default language: English.
- No external images, fonts, CDNs, tracking or API keys. Inline SVG only.
- Respect `prefers-reduced-motion` for all animations.
- Never add: student ID, phone, address, grades, documents, real awards, invented projects/skills/dates, Lorem ipsum, placeholder names, login, database.

## Commands

No build. To preview locally: `python3 -m http.server 8000` and open <http://localhost:8000>.

## Acceptance criteria

- Site renders correctly at 360 px and 1366 px with no horizontal scroll; on phones the menu opens via a button.
- All three languages are complete on every page; switching keeps the same page, sets `?lang=xx`, updates `<html lang>`, title and meta description, and persists after reload.
- Contact form validates name (min 2) and message (min 10), shows localized errors, and after a valid submit shows the demo notice plus the GitHub link. It sends and stores nothing.
- Privacy page states: no accounts, no analytics, no cookies, demo form stores and sends nothing.
- Every page has a title, meta description, semantic landmarks, skip link, visible focus, labelled form fields and works with keyboard only.
- Kazakh glyphs render correctly on all pages.
