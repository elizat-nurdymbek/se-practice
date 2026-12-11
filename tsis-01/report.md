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
| Vibe-coding platform and plan (`free` and its name) | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | |
| Hosting (InfinityFree, the subdomain) | |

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
| CP1 Requirements | 2026-12-12 | c7ce393 | none | Wrote §2 (baseline, FR, NFR, stories, AC, backlog) and §3 (content and privacy). |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Intro text (Home) | yes | yes | yes | Written by me with AI draft, owner: me | Own work |
| Education text (KBTU, Information Systems, high school) | yes | yes | yes | My own information, owner: me | Own work |
| VolunteerPlatform description | yes | yes | yes | My team project, owner: me and my team | Team knows; I describe only my part, no team names |
| Interests text (mountains, cooking, series) | yes | yes | yes | My own information, owner: me | Own work |
| Mountain photos (if used) | n/a | n/a | n/a | My own photos, owner: me | Own work |
| Icons | n/a | n/a | n/a | Bolt.new, Lucide | ISC |
| Font | n/a | n/a | n/a | Google Fonts | OFL |
| CSS framework | n/a | n/a | n/a | Bootstrap | MIT |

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
(paste here)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | |
| Mobile | |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | |
| Structure | component or class | |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | |
| Navigation | |
| Language switching | |
| Storage | |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| | | |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
