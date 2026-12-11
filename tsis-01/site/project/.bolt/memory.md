# Project memory

## Product intent & audience

- Static personal portfolio site for Elizat Nurdymbek (KBTU, Information Systems; formerly SITE high school); audience is visitors/recruiters wanting a simple bilingual personal page.
- Six pages: index (Home), about (education, school, future plans), projects (VolunteerPlatform team project — user contributed and presented in final demo), interests (mountains, cooking, watching series), contact, privacy.
- Facts are strictly limited to owner-provided info; missing/TODO facts show "Coming soon". Never invent awards, skills, dates, photos, or links.
- No backend, no login/database, no analytics, no external images/fonts/CDNs/tracking; runs by opening index.html or via upload to a free static host.

## Brand personality & voice

- Calm, clean, personal; mountain/nature mood.
- Trilingual (KK | RU | EN) with complete, verified translations; Kazakh letters ә ғ қ ң ө ұ ү һ і verified to render.

## Visual design & UX direction

- One accent colour in a mountain-green palette; system fonts only; inline SVG icons/mountain artwork.
- Mobile first, no horizontal scroll at 360 px or 1366 px; header menu opens via button on phones; shared header/footer across pages.
- Accessibility: semantic landmarks, skip link, labels for form fields, visible focus, full keyboard support, alt text on all images, ≥4.5:1 text contrast.
- Small CSS-only animations that respect `prefers-reduced-motion`.

## Decisions, constraints & rationale

- Plain HTML/CSS/vanilla JS, no build step or npm — deploys as plain files.
- All page texts live in `lang/kk.json`, `lang/ru.json`, `lang/en.json`; pages use `data-i18n` keys; `js/i18n.js` loads JSON, swaps texts, sets `<html lang>`, updates title + meta description. Language switch keeps same page, appends `?lang=xx`, saves choice in localStorage inside try/catch; default English; UTF-8 throughout.
- Contact form (Name ≥2 chars, Message ≥10 chars) validated in `js/form.js`; error/success messages from the three JSON files. Demo form sends/stores nothing — after valid submit shows demo notice with GitHub link (github.com/elizat-nurdymbek).
- Privacy page: trilingual statement — no accounts, analytics, or cookies; demo form sends nothing.
- Strict: no student ID, phone, address, grades, documents, secrets/API keys, Lorem ipsum, or placeholder names.
- Supporting docs: README.md (run/deploy) and AGENTS.md (scope, commands, conventions, acceptance criteria); plus `css/style.css`, `js/i18n.js`, `js/form.js`, `lang/*.json`.

## Open questions & assumptions

- Contact form is demo-only per request; no backend or submission storage.
- Placeholder/TODO facts currently display "Coming soon" until owner supplies real content (photos, additional projects, dates).