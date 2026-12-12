# Personal website — Elizat Nurdymbek

A static personal website for Elizat Nurdymbek, Information Systems student at KBTU.
Plain HTML, CSS and vanilla JavaScript. No frameworks, no build step, no backend, no external assets — it runs on any free static host.

## Pages

- `index.html` — Home
- `about.html` — education, high school, future plans
- `projects.html` — VolunteerPlatform team project
- `interests.html` — mountains, cooking, watching series
- `contact.html` — demo contact form + GitHub link
- `privacy.html` — privacy statement

## Languages

Kazakh, Russian and English. All texts live in `lang/kk.json`, `lang/ru.json` and `lang/en.json`; pages only contain `data-i18n` keys. `js/i18n.js` loads the right file, replaces texts, updates `<html lang>`, the page title and the meta description. The language switch (KK | RU | EN) is in the header of every page, keeps the visitor on the same page (`?lang=xx`) and remembers the choice in `localStorage`. Default language: English.

## Run it

Option 1 — just open it: double-click `index.html`. Everything works from the file system.

Option 2 — a simple local server (needed by some browsers for `fetch` of the language files):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

Upload all files and folders (`index.html`, the other five `.html` pages, `css/`, `js/`, `lang/`, `README.md`, `AGENTS.md`) to any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages. No build step or configuration is needed.

## Notes

- The contact form is a demo: it validates locally and sends/stores nothing. It points visitors to the GitHub profile instead.
- No accounts, no analytics, no cookies, no tracking, no external images, fonts, CDNs or API keys.
- The privacy page states this in all three languages.
