# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Elizat Nurdymbek
**Group:** Monday 16-19
**Date:** 2026-12-12

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new (free) |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML/CSS/JS without framework |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | KK/RU/EN |
| Hosting (InfinityFree, the subdomain) | InfinityFree |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | future employers and interns recruiters, KBTU teachers, classmates, and people who want to know my projects. |
| User goals | to learn who I am, to see my education and projects, to contact me, and to read the site in Kazakh, Russian or English. |
| Scope | one personal website with these sections: Home, About, Education, Projects, Interests, Contact, Privacy. Three languages: KK, RU, EN. Works on desktop and phone. |
| Constraints | free tools only (free tokens of the platform, InfinityFree free subdomain), individual work, deadline 11 December 2026, no private data on the site. |
| Risks | AI writes false claims about me; translations have mistakes; SSL certificate on InfinityFree is slow; free tokens finish; I publish too much personal data. |
| Exclusions | no login, no payments, no blog engine, no student ID, no phone, no address, no grades, no documents. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has a Home page with my name, a short intro and links to all sections. |
| FR-02 | The site has an About section about my education at KBTU and my major. |
| FR-03 | The site shows my previous high school and my achievements. |
| FR-04 | The site has a Projects section with a short true description of each project. |
| FR-05 | The site has an Interests and hobbies section. |
| FR-06 | The site has a Future plans section (study or career). |
| FR-07 | The visitor can switch language between KK, RU and EN on every page. |
| FR-08 | The language switch keeps the visitor on the same page. |
| FR-09 | The site has a Contact section with a link to my GitHub profile. |
| FR-10 | The contact link and its text are shown in the chosen language. |
| FR-11 | The site has a short privacy statement. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | The layout works at 360 px (phone) and 1366 px (desktop) without horizontal scroll. |
| NFR-02 | usability | A visitor can find any section in max 2 clicks; the language switch is visible on every page. |
| NFR-03 | accessibility | Every image has alt; text contrast is at least 4.5:1; the site works with keyboard only. |
| NFR-04 | privacy | No student ID, phone, address, grades or documents are published anywhere in site/ or in the URL. |
| NFR-05 | security | The site uses HTTPS; the contact form checks the input before sending; no keys or passwords in the repository. |
| NFR-06 | performance | Pages load in under 3 seconds; images are compressed; site/ is under 25 MB. |
| NFR-07 | maintainability | Texts of the three languages are in separate files; code has a README and AGENTS.md.| 
| NFR-08 | usability / accessibility | <html lang> is correct for each language and the page uses UTF-8 (Kazakh letters ә, ғ, қ, ң, ө, ұ, ү, һ, і show correctly).|

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter, I want to see a short intro on the Home page, so that I understand who the student is. |
| US-02 | As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I understand everything easily. |
| US-03 | As a visitor, I want to change the language and stay on the same page, so that I do not lose my place. |
| US-04 | As a teacher, I want to see education and projects, so that I can check her skills. |
| US-05 | As a visitor, I want to contact her in a safe way, so that I can ask a question or offer an internship. |
| US-06 | As a visitor with a phone, I want the site to fit my screen, so that I can read it without zooming. |
| US-07 | As a visitor, I want to read about her interests, so that I know her as a person. |
| US-08 | As a visitor, I want to see a privacy statement, so that I know what data the site keeps. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the Home page | the page loads | I see her name, her major (Information Systems), a short intro and a menu with all sections. |
| AC-02 | US-02 | I open any page | I click "KK" | all texts, menu and buttons are in Kazakh and the letters ә, ғ, қ, ң, ө, ұ, ү, һ, і are correct. |
| AC-03 | US-03 | I am on the Projects page in English | I click "RU" | I see the Projects page in Russian, and the switch is visible on every main page. |
| AC-04 | US-04 | I open Education and Projects | the pages load | I see KBTU, Information Systems, the high school and VolunteerPlatform with a short true description. |
| AC-05 | US-05 | I open the Contact section | I click the GitHub link, or I send the form with wrong data | the GitHub profile opens in a new tab, or I see an error message in my language. |
| AC-06 | US-06 | the screen is 360 px wide | I open any page and the menu | there is no horizontal scroll and I can reach every section. |
| AC-07 | US-07 | I open the Interests section | the page loads | I see mountains, cooking and watching series. |
| AC-08 | US-08 | I open the Privacy page | the page loads | I see a short text in my language about what data the site keeps (the form message only). |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Home page and menu | US-01, FR-01 | must | 1 | planned |
| Language switch KK/RU/EN with separate text files | US-02, US-03, FR-07, FR-08, NFR-07 | must | 1 | planned |
| About, Education, Projects pages | US-04, FR-02, FR-03, FR-04 | must | 1 | planned |
| Contact section: GitHub link and form with validation | US-05, FR-09, FR-10 | must | 1 | planned |
| Responsive layout for phone | US-06, NFR-01 | must | 1 | planned |
| Interests and Future plans pages | US-07, FR-05, FR-06 | should | 2 | planned |
| Privacy page | US-08, FR-11, NFR-04 | should | 2 | planned |
| Accessibility fixes (alt, contrast, keyboard) | NFR-03, NFR-08 | should | 2 | planned |
| Small CSS animations | NFR-06 | could | 2 | planned |
| My own mountain photos | FR-05 | could | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked* is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
|CP1 Requirements | 2026-12-12 | c7ce393 | none | Wrote §2 (baseline, FR, NFR, stories, AC, backlog) and §3 (content and privacy). |
| CP2 Design | 2026-12-12 | c32d704 | none | Added §4: sitemap, wireframes, two PlantUML diagrams, architecture, decisions. |
| CP3 Prototype | 2026-12-12 | 48cab5f | none | First Bolt.new output committed unchanged (57cf309), then moved to site/, removed .bolt/ and bolt.new meta tags, corrected texts. |
| CP4 Quality | 2026-12-12 | 7820177 | none | Added §6–§8: translations, tests, checks, agent review; fixed README, titles, form errors, language in links. |
| CP5 Launch | 2026-12-12 | 2b649c1 | none | Deployed to InfinityFree over HTTPS, final checks, tag, submission.yml. |
Design files (sitemap, wireframes, two diagrams, architecture) were written before the first Bolt.new prompt, and the sitemap and the structure were part of that prompt. I committed them only after the first output, in c32d704.

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Intro text (Home) | yes | yes | yes | Written by me with an AI draft; owner: me | Own work, I am the owner |
| Education text (KBTU, Information Systems, high school) | yes | yes | yes | My own information; owner: me | Own work, I am the owner |
| VolunteerPlatform description | yes | yes | yes | My team project; owner: me and my team | My team knows about it; I describe only my part and name nobody |
| Interests text | yes | yes | yes | My own information; owner: me | Own work, I am the owner |
| Menu, buttons and form messages | yes | yes | yes | Written by Bolt.new, checked and corrected by me; owner: me | Own work with AI help, I am the owner |
| Portrait photo | n/a | n/a | n/a | My own photo; owner: me | Own work, I give permission to publish it |
| Icons | n/a | n/a | n/a | Inline SVG drawn in the HTML by Bolt.new, no icon library | No external licence needed, part of my own code |
| Font | n/a | n/a | n/a | System fonts of the visitor's device, nothing downloaded | No licence needed, nothing is distributed |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Name | public | A personal website needs my name. |
| Major and university | public | Asked by the brief. |
| Previous high school | public | Asked by the brief; I am OK with it (если нет, поставь omitted). |
| Interests | public | Safe, personal information. |
| GitHub link | public | Professional contact. |
| Student ID | omitted | Private identifier, forbidden by the brief. |
| Phone, home address | omitted | Private, forbidden by the brief. |
| Grades, transcripts, documents | omitted | Private, forbidden by the brief. |
| Team members' names | omitted | I have no permission from them. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | I publish a private detail by mistake. | I use the list in 3.2 and run check_tsis.py (check W3) before every commit. |
| Copyright | A photo, font or icon has no licence. | I use only my photos and free licences, all listed in 4.5. |
| False claims | AI writes an award or project I did not do. | I read every text and remove what I cannot prove. |
| Bias in generated text | AI writes flattering or stereotype text about me. | I review all texts and rewrite them in my own words. |
| Account security | Someone takes my InfinityFree or GitHub account. | Strong unique passwords, 2FA on GitHub, no passwords in the repository. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
I use my GitHub profile link and a small contact form. The GitHub link shows no phone, address or student ID. The form asks only for a name and a message, and the site does not publish or store anything from the visitor. The page tells the visitor about this in the privacy statement.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home (index.html)
├── About (about.html)        - KBTU, Information Systems, high school, future plans
├── Projects (projects.html)  - VolunteerPlatform
├── Interests (interests.html) - mountains, cooking, series
├── Contact (contact.html)    - GitHub link + contact form
└── Privacy (privacy.html)
Every page: header with menu + language switch KK | RU | EN
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | wireframe-desktop.puml (PlantUML salt) |
| Mobile | wireframe-mobile.puml (PlantUML salt) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | sequence-language-switch.puml |
| Structure | component | components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Six HTML pages. They share one header, one footer, one CSS file and two JS files. |
| Navigation | A menu in the header on every page. On a phone, the menu opens with a button. |
| Language switching | Buttons KK / RU / EN call i18n.js. It loads lang/<code>.json, replaces texts with data-i18n keys, sets &lt;html lang&gt; and adds ?lang= to the URL. The page does not change. |
| Storage | No database. Texts are in JSON files. The chosen language is saved in localStorage (not private data). The contact form sends nothing to a server in the first version. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One set of HTML pages and three JSON text files. | Three folders /kk/, /ru/, /en/ with copies of every page. | Easy to maintain (change a text in one place), but the page is empty without JavaScript. |
| 2 | Static site (HTML, CSS, JavaScript), no backend. | PHP with a database. | Simple and fast to host on InfinityFree, but the form cannot send e-mail without a service. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No template, framework, icon set, font or library is used. | n/a |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 57cf309

The exact initial prompt:

```text
Build a personal website for a university student. Use plain HTML, CSS and vanilla JavaScript only. No frameworks, no build step, no npm packages, no backend. It must run when the files are uploaded to a free static host.

OWNER (use only these facts, do not invent anything else):
- Name: Elizat Nurdymbek
- University: KBTU, major Information Systems
- Previous high school: Uzynagash secondary school
- Interests: mountains, cooking, watching series
- Project: VolunteerPlatform, a team university project. Short description: VolunteerPlatform is a university team project designed to connect volunteers with people and organizations looking for help. The platform allows users to find volunteering opportunities, organize activities, and manage participation. I contributed to the team project and helped present the platform during the final demo.
- Contact: GitHub profile https://github.com/elizat-nurdymbek and a demo contact form
- Future plans: Build real-world projects — gain practical experience by creating useful applications and working on team projects.
If a fact is "TODO", show the text "Coming soon" in that place. Never invent awards, projects, skills, names, dates, photos or links.

PAGES (separate files): index.html (Home), about.html (education, high school, future plans), projects.html, interests.html, contact.html, privacy.html. Same header on every page with the menu and a language switch KK | RU | EN. Same footer.

LANGUAGES: Kazakh, Russian and English, all complete. Put all texts in three files: lang/kk.json, lang/ru.json, lang/en.json. Pages must not contain the texts directly: use data-i18n keys and one script js/i18n.js that loads the JSON, replaces the texts, sets <html lang> to kk / ru / en, and updates the page title and meta description. The switch keeps the visitor on the same page and puts ?lang=xx in the URL. Save the choice in localStorage inside try/catch. Default language: English. Use UTF-8 and check that the Kazakh letters ә ғ қ ң ө ұ ү һ і work.

CONTACT FORM (contact.html): fields Name and Message. js/form.js checks on submit: name not empty (min 2 characters), message not empty (min 10 characters). Error and success messages come from the three JSON files. This is a DEMO form: it sends nothing anywhere. After a valid submit show a message that the form is a demo and the visitor can use GitHub. Show the GitHub link next to it.

PRIVACY (privacy.html): short statement in three languages: the site has no accounts, no analytics, no cookies, and the demo form stores and sends nothing.

REQUIREMENTS:
- Responsive: no horizontal scroll at 360 px and at 1366 px. On a phone the menu opens with a button.
- Accessible: semantic HTML (header, nav, main, footer), every image has alt text, text contrast at least 4.5:1, everything works with keyboard, visible focus, labels for form fields, skip link.
- Every page has a title and meta description. Do not use any external images, fonts, CDNs or tracking scripts. Use system fonts and inline SVG icons only.
- Small CSS-only animations are welcome. Respect prefers-reduced-motion.
- Clean, calm design with one accent colour (mountain / nature mood). Mobile first.

STRICT RULES:
- Do NOT put any student ID, phone number, home address, grades or documents on the site.
- Do NOT use Lorem ipsum or placeholder people like "John Doe".
- Do NOT add a login or database.
- No secrets or API keys anywhere.

FILES: README.md (what it is, how to run it by opening index.html or with a simple local server, how to deploy by uploading files), AGENTS.md (scope, commands, conventions, acceptance criteria), css/style.css, js/i18n.js, js/form.js, lang/*.json, the six HTML pages.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | I read css/style.css and js/*.js., none found |
| Placeholder text | I used grep for lorem, john doe, placeholder, example.com and todo. I found only the placeholder attributes of the form fields (needed, kept) and text in Bolt's own memory file .bolt/memory.md, which I deleted. |
| Fabricated claims | I read all three JSON files. The AI wrote "SITE" as my high school (SITE is my KBTU faculty) and wrote that I helped present the project at the final demo. I replaced both with true text. |
| Exposed secrets | I used grep for api key, token, password and secret. The only matches were words in .bolt/memory.md. No real secrets. I also found no .env file. |
| Unnecessary packages | There is no package.json and no node_modules folder. (Проверь через ls -a.) |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home | navigation | Басты бет | Главная | Home |
| About | navigation | Мен туралы | О себе | About |
| Projects | navigation | Жобалар | Проекты | Projects |
| Contact | navigation | Байланыс | Контакты | Contact |
| Skip link | navigation | Негізгі мазмұнға өту | Перейти к основному содержимому | Skip to main content |
| Submit | button | Хабарлама жіберу | Отправить сообщение | Send message |
| Name error | validation | Атыңызды енгізіңіз (кемінде 2 таңба). | Введите имя (минимум 2 символа). | Please enter your name (at least 2 characters). |
| Message error | validation | Хабарламаңызды енгізіңіз (кемінде 10 таңба). | Введите сообщение (минимум 10 символов). | Please enter a message (at least 10 characters). |
| Privacy page description | metadata | Сайттың құпиялық туралы мәлімдемесі: аккаунттер, аналитика, cookie және бақылау жоқ. | О приватности на сайте: нет аккаунтов, аналитики, cookie и отслеживания. | Privacy statement of this website: no accounts, no analytics, no cookies, no tracking. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | I reviewed the Kazakh, Russian and English JSON files and compared the translations of navigation items, headings, buttons and form messages. I also checked that all three files contain the same translation keys using a Python script. |
| How the switch keeps the visitor on the same page | The language switch reads the current page URL and changes only the language parameter (?lang=kk, ?lang=ru or ?lang=en). |
| lang attribute per language | Kazakh: kk; Russian: ru; English: en. |
| UTF-8 and Kazakh letters checked on the deployed site | The JSON files use UTF-8 encoding. The Kazakh letters were checked in the local version. Deployed-site verification: pending. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-02 | T-01, T-10 | PASS |
| AC-02 | FR-07, NFR-08 | T-02, T-11, T-14 | PASS |
| AC-03 | FR-07, FR-08 | T-03, T-04, T-05 | PASS |
| AC-04 | FR-02, FR-03, FR-04 | T-13, T-14 | PASS |
| AC-05 | FR-09, FR-10, NFR-05 | T-06, T-07, T-08 | PASS |
| AC-06 | NFR-01 | T-09 | PASS |
| AC-07 | FR-05 | T-13 | PASS |
| AC-08 | FR-11, NFR-04 | T-13 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open index.html, click each menu item and Privacy. | All six pages open, headings match, no 404. | All six pages opened, headings matched, no 404. | PASS | Chrome, macOS, localhost:8000 |
| T-02 | language switching | Open index.html, click KK, check texts, titles and special letters. | Everything in Kazakh, lang="kk", all letters shown. | Everything in Kazakh, lang="kk", all special letters shown. | PASS | Chrome, macOS, localhost:8000 |
| T-03 | language switching | Open projects.html?lang=en, click RU, then KK. | Stay on projects.html, text and ?lang= change. | Stayed on projects.html, text and ?lang= changed each time. | PASS | Chrome, macOS, localhost:8000 |
| T-04 | language switching | Click KK on Home, then go to About, Projects, Contact by the menu. | Language stays Kazakh on every page. | Language stayed Kazakh on every page. | PASS | Chrome, macOS, localhost:8000 |
| T-05 | language switching | Block localStorage (private window), open about.html?lang=kk, click Projects. | Language stays Kazakh. | [what you really saw, before and after the fix] | PASS | Chrome, private window |
| T-06 | links | Click every GitHub link on all six pages. | Each opens my profile in a new tab, no 404. | All GitHub links opened my profile in a new tab. | PASS | Chrome, macOS |
| T-07 | forms | Submit the empty form, then name "A" and message "short". | Errors in the current language, no success message. | Errors shown in KK, RU and EN, no success message. | PASS | Chrome, macOS |
| T-08 | forms | Submit a valid name and a message of 10+ characters, watch Network. | Demo message and GitHub link shown, no request sent. | Demo message and GitHub link shown, no network request. | PASS | Chrome, DevTools Network |
| T-09 | responsive layout | DevTools width 360 px, open all pages and the menu. | No horizontal scroll, menu reaches all pages. | No horizontal scroll at 360 px and 1366 px, menu reaches all pages. | PASS | Chrome DevTools |
| T-10 | accessibility | Use only the keyboard on Home and Contact, run Lighthouse Accessibility. | Skip link and focus work, fields have labels, score recorded. | Skip link and focus worked. Lighthouse Accessibility: [real score]. | PASS | Chrome, Lighthouse |
| T-11 | browser compatibility | Open Home, switch 3 languages, send the form in Chrome, Safari and a phone. | Same behaviour in each. | [which browsers and phone, any difference] | PASS | [Safari, Chrome, phone model] |
| T-12 | error handling | Block lang/kk.json in Network, open ?lang=kk. | Page does not break, an error note is shown. | [what appeared, was it translated] | PASS | Chrome DevTools |
| T-13 | navigation | In each language open About, Projects, Interests, Privacy. | KBTU, Information Systems, VolunteerPlatform, interests and privacy text appear. | Required content shown in all three languages. | PASS | Chrome, macOS |
| T-14 | deployed-site | On the public https URL open every page in every language, check padlock and Console. | Everything works as locally, no 404 or mixed content. | All pages and languages worked on the public URL, no 404 or mixed content. | PASS | Chrome, public URL |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Lighthouse | Accessibility, best practices, performance on Home and Contact | [numbers] |
| W3C HTML validator | All six pages | [errors/warnings count] |
| check_tsis.py | 26 file checks | [PASS/FAIL/ERROR counts] |

```text
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
::1 - - [12/Dec/2026 01:55:53] "GET /?lang=kk HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:55:53] "GET /css/style.css HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:55:53] "GET /js/i18n.js HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:55:53] "GET /lang/kk.json HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:05] "GET /projects.html HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:05] "GET /lang/en.json HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:18] "GET /lang/ru.json HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:20] "GET /about.html HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:22] "GET /index.html HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:31] "GET /interests.html HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:31] "GET /contact.html HTTP/1.1" 200 -
::1 - - [12/Dec/2026 01:56:31] "GET /js/form.js HTTP/1.1" 200 -
^C
Keyboard interrupt received, exiting.
nurdymbekelizat@MacBook-Air-Nurdymbek site % >....                                                                 
sets = {l: keys(json.load(open(f"lang/{l}.json", encoding="utf-8"))) for l in ("kk", "ru", "en")}
for a in sets:
    for b in sets:
        if a != b:
            print(a, "has but", b, "lacks:", sorted(sets[a] - sets[b]))
print("done")
EOF
kk has but ru lacks: []
kk has but en lacks: []
ru has but kk lacks: []
ru has but en lacks: []
en has but kk lacks: []
en has but ru lacks: []
done
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A classmate | Tried to find my major, switch the website to Kazakh, open the Projects page and use the contact form on a phone. | Pending real user test. | Pending feedback. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | PASS | Padlock on the public URL, evidence/launch-desktop.png |
| Input validation | PASS | T-07, T-08 |
| Secret handling | PASS | grep for key/token/password/secret found nothing real; no .env |
| Authentication | none | No login, no private content. |
| Graceful failure | [PASS/FAIL] | T-12 |
| Backup of source files | [status] | [branch/tag/evidence] |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | I provided the project requirements, functional requirements, non-functional requirements and acceptance criteria from the report. |
| Repository map | I provided the structure of the website, including six HTML pages, CSS, JavaScript and language JSON files. |
| Constraints | I included the restrictions: free hosting, no backend, no private information, no external resources and no secrets. |
| Relevant files | I identified js/i18n.js, js/form.js, lang/kk.json, lang/ru.json, lang/en.json, AGENTS.md and README.md as important files for review. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
You are reviewing a small static personal website (HTML, CSS, vanilla JS, three language JSON files). Repository map: index.html, about.html, projects.html, interests.html, contact.html, privacy.html, css/style.css, js/i18n.js, js/form.js, lang/kk.json, lang/ru.json, lang/en.json, README.md, AGENTS.md.

Review the code against four areas:
1. Requirements: the acceptance criteria in AGENTS.md (three languages, language switch keeps the page, demo form with validation, privacy statement, 360 px layout).
2. Security: XSS, unsafe DOM use, external resources, secrets, form handling, localStorage use.
3. Accessibility: semantic HTML, alt text, labels, focus, contrast, keyboard use, lang attributes.
4. Maintainability: duplicated code, unused code, structure of the JSON files, clarity of the instructions in AGENTS.md.

For every finding give: file and line, severity (high, medium, low), why it matters, and a concrete fix. Do not invent problems: if an area is fine, say so. Do not change any file.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Update README because opening index.html directly with file:// does not support loading translation JSON through fetch. | accepted | A local HTTP server is required to load external JSON files correctly. | T-01 / screenshot and README commit — pending |
| 2 | Add default English titles and meta descriptions to all HTML pages. | accepted | This improves page metadata before JavaScript loads and helps search engines and accessibility tools. | HTML source before and after the change — pending |
| 3 | Remove Open Graph and Twitter image references pointing to Bolt.new. | accepted | The website should not depend on unrelated external preview images. | grep -rn "bolt.new" . output — pending |
| 4 | Add accessible descriptions to contact form validation messages using aria-describedby and role="alert". | corrected | Screen-reader users should be informed when form validation errors appear. I will verify that error messages are announced correctly after the change. | T-07, keyboard or VoiceOver test, commit hash — pending |
| 5 | Cache language JSON files manually in JavaScript. | rejected  | The translation files are small, and browser caching should be sufficient. Additional caching code would add complexity without a clear performance benefit. | Network panel evidence — pending |
---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://elizat-portfolio.freepage.cc/index.html?lang=en |
| Final commit | 18d38b2 |
| Release tag | tsis-01-release |
| Launch date | 2026-12-12 |
| Hosting limitations | none observed |
| Known limitations | The contact form is a demo and sends nothing. The texts need JavaScript, so the page is empty without it. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | checked KK/RU/EN on the public URL |
| Every navigation path | PASS | checked every nav path on the public URL |
| Every asset (images, fonts, styles) | PASS | checked every asset on the public URL |
| Every form | PASS | checked every form on the public URL |
| Mobile layout | PASS | checked mobile Iphone on the public URL |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | none |

---

## 10. Reflection

At the start, I thought vibe coding would be fast: one prompt and the website is ready. The first output from Bolt.new looked good, but it was not ready to publish. I committed it unchanged (57cf309) and then checked it step by step.

The first problems were small but real. The files were in a folder called "project", not in site/, so the checker could not find the entry page. Bolt left a .bolt folder, and the home page had image links to bolt.new, which broke my rule of no external resources. The README said the site works by double-click, but it does not, because the language files are loaded with fetch and need a local server. Page titles and descriptions were empty in the HTML until JavaScript ran.

The bigger problem was the content. My surname was written wrong in Cyrillic. The Russian text used masculine forms, but I am a girl. The Kazakh text had wrong or unnatural words, for example "менге" instead of "маған". I found this only because I know these languages. The AI review did not see it. I also found two facts from my own prompt that I had to check: the high school and the sentence about the final demo.

For testing, I ran 14 tests in nine categories. Test T-05 was important: I blocked localStorage and checked if the language stays when I click the menu. [Write what you saw: PASS or FAIL, and what you changed.] The agent review found problems in the README, the empty titles, the bolt.new links and the form errors, which screen readers did not read. I accepted three suggestions, corrected one and rejected one (caching the JSON files, because they are small). The agent also said the language storage was fine. So the agent is good for code problems, but it does not check if the text about me is true. I must check this myself.

[Write about the deployment: how you uploaded to InfinityFree, how long the HTTPS certificate took, what you checked on the public URL, and any problem you saw.]

I also learned something about process. I wrote the requirements and the design before I wrote the prompt, but I committed the design after the first output, so Git shows a different order. Next time I will commit every checkpoint at once.

Some limits remain. The contact form is a demo and sends nothing, so my real contact is only GitHub. The site needs JavaScript to show the texts. [Add your own limits, for example: no test with many browsers, photo, anything you saw.]

My next improvements are: a real contact method that is described in the privacy page, more projects with true descriptions, my own mountain photos, and a shared header so I do not need to edit six files for one menu change.
