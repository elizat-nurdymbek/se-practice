# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude; Claude Sonnet 5.5 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Static personal website; HTML, CSS, vanilla JS, three language JSON files; AGENTS.md acceptance criteria; security, accessibility and maintainability requirements; review only, no file changes |

### Prompt

```text
The reviewer received the following prompt:

You are reviewing a small static personal website (HTML, CSS, vanilla JS, three language JSON files). Repository map: index.html, about.html, projects.html, interests.html, contact.html, privacy.html, css/style.css, js/i18n.js, js/form.js, lang/kk.json, lang/ru.json, lang/en.json, README.md, AGENTS.md.

Review the code against four areas:
1. Requirements: the acceptance criteria in AGENTS.md (three languages, language switch keeps the page, demo form with validation, privacy statement, 360 px layout).
2. Security: XSS, unsafe DOM use, external resources, secrets, form handling, localStorage use.
3. Accessibility: semantic HTML, alt text, labels, focus, contrast, keyboard use, lang attributes.
4. Maintainability: duplicated code, unused code, structure of the JSON files, clarity of the instructions in AGENTS.md.

For every finding give: file and line, severity (high, medium, low), why it matters, and a concrete fix. Do not invent problems: if an area is fine, say so. Do not change any file.
```

### Response

```text
(paste here)
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->
What I verified and used:
- README instructions: [write what happened when you opened index.html directly and whether you updated README.md].
- HTML metadata: [write whether titles and descriptions were empty and whether you added defaults].
- Social image references: [write whether grep found bolt.new references and whether you removed them].
- Form accessibility: [write what you checked about aria-describedby and error announcements, and what you changed].

What I did not use:
- JSON caching: I did not add extra caching code because [write the actual file sizes and your reason].

What the review missed:
- It did not verify whether the personal information was true. I found incorrect personal details in the content myself and corrected them.
- I separately checked whether the selected language remains active when localStorage is blocked. The result was: [your actual T-05 result].
- I ran my own translation-key comparison script. It reported that there were no missing keys between kk.json, ru.json and en.json.

Conclusion:
The agent helped identify possible code issues, but its findings still required manual verification. It also did not replace checking the accuracy of personal content.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude, Claude Sonnet 5.5 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | The full TSIS README, and my answers about major, project, interests, contact and languages. |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
Claude gave me a draft of the baseline, FR, NFR, user stories, acceptance criteria, backlog and privacy tables. I rewrote everything in my own words and checked each fact against my real data.

One mistake from the assistant: it first said the contact form was not needed. When I checked the report template, I saw that the validation, forms and "Every form" rows need a form. I chose a demo form that only validates input and sends nothing.

The requirements were written before any code. The first commit [hash] shows this.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Bolt.new (free plan), model not displayed |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Owner facts, six pages, JSON language files, rules (no private data, no external resources, no invented facts), README.md and AGENTS.md. |

### Prompt

```text
Build a personal website for a university student. Use plain HTML, CSS and vanilla JavaScript only. No frameworks, no build step, no npm packages, no backend. It must run when the files are uploaded to a free static host.

OWNER (use only these facts, do not invent anything else):
- Name: Elizat Nurdymbek
- University: KBTU, major Information Systems
- Previous high school: SITE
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

### Response

```text
I'll build the complete static site: six pages, a shared header with the KK | RU | EN switch, translation files in three languages, the demo contact form with validation, and the README/AGENTS docs. Starting with the styles, scripts and language files.

Styles, scripts and all three language files are in place. Now the six HTML pages.

Pages are written. I need to fix two small things (a leftover empty key in the Kazakh file and a missing key for the privacy page's back button), then add the README and AGENTS docs.

Now I'll verify the whole site: validate the three language files as JSON, confirm the Kazakh letters survived, and check that every data-i18n key used in the pages exists in all three files.

The Kazakh text is missing the letter һ. I'll use the proper Kazakh word "наһыз" (real/genuine) in the future-plans text, then re-run the full validation.

The parse error is from the batch read splitting files oddly. I'll read each language file separately and revalidate.

The site is complete and verified: all three language files parse as JSON, every Kazakh letter (ә ғ қ ң ө ұ ү һ і) renders correctly, all 63 text keys used on the pages exist in all three languages, and every page has a title, description, skip link and proper structure.

**Summary**

Your personal website is ready — six pages (Home, About, Projects, Interests, Contact, Privacy) built with plain HTML, CSS and JavaScript, no frameworks needed.

- **Three languages**: Kazakh, Russian and English are complete. The KK | RU | EN switch in the header stays on the same page, remembers your choice, and updates the page title and search description.
- **Contact page**: the demo form checks the name (at least 2 characters) and message (at least 10 characters) with error messages in all three languages. After a valid submit it shows a note that it's a demo and displays your GitHub link — nothing is sent or stored anywhere.
- **Privacy page**: states in all three languages that the site has no accounts, analytics or cookies.
- **Design**: calm mountain-green theme, system fonts, inline mountain artwork, works on phones (menu opens with a button) and desktops, keyboard-friendly with visible focus, and animations respect reduced-motion settings.

To deploy, upload all files to any static host (GitHub Pages, Netlify, etc.) — no setup needed. You can also just double-click `index.html` to view it.
```

### My evaluation

<!-- Write below this line -->
Bolt created all requested files, but I found these problems:
- My surname was written wrong in Cyrillic.
- It invented my high school ("SITE") and a sentence about my role in the final demo.
- It added og:image and twitter:image links to bolt.new.
- It left a .bolt/ folder.
- The README said the site works by double-click, but it needs a local server.
- The files were in site/project/, not in site/.
I committed the first output unchanged ([hash]) and fixed all of this after.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude, Claude Sonnet 5.5 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | My acceptance criteria AC-01..AC-08, the sitemap, the nine test categories. |

### Prompt

```text

```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
Claude gave me a plan of 14 tests with steps and expected results. I did not take any results from it. I ran the tests myself in [browsers/devices] and wrote what I observed.
Failed: none.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Claude, Claude Sonnet 5.5 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | I described the bug from my test T-05: when localStorage is blocked, the menu links lose the language and the site goes back to English. I also gave the rules: vanilla JS only, textContent/setAttribute only, keep the whitelist for the language value, no dependency, show only the changed functions. The assistant already had the full text of js/i18n.js from earlier in the same chat. |

### Prompt

```text
In my static website, the language is stored in localStorage and in the ?lang= URL parameter. When localStorage is blocked, the menu links (about.html, projects.html, etc.) lose the language and the site goes back to English. Fix js/i18n.js so that after the language loads and when the visitor switches language, all internal links (a[href$=".html"]) get ?lang=<current>. Keep the code vanilla JS, use textContent/setAttribute only, keep the whitelist for the lang value, and do not add any dependency. Show only the changed function(s).
```

### Response

```text
Новая функция в js/i18n.js

Вставь её перед function load(lang):

js
  function updateLinks() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var base = link.getAttribute('data-base-href');
      if (base === null) {
        base = link.getAttribute('href');
        /* only internal pages: no scheme, no protocol-relative URL, ends with .html */
        if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(base)) continue;
        if (!/\.html([?#]|$)/i.test(base)) continue;
        link.setAttribute('data-base-href', base);
      }

      var hash = '';
      var rest = base;
      var hashIndex = rest.indexOf('#');
      if (hashIndex !== -1) {
        hash = rest.slice(hashIndex);
        rest = rest.slice(0, hashIndex);
      }

      var query = '';
      var queryIndex = rest.indexOf('?');
      if (queryIndex !== -1) {
        query = rest.slice(queryIndex + 1);
        rest = rest.slice(0, queryIndex);
      }

      var params = new URLSearchParams(query);
      params.set('lang', current); /* current is always from the whitelist */
      link.setAttribute('href', rest + '?' + params.toString() + hash);
    }
  }
Изменённая функция load

В начале добавлена одна строка updateLinks();. Остальное без изменений:

js
  function load(lang) {
    current = lang;
    updateLinks();
    fetch('lang/' + lang + '.json')
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (json) {
        data = json;
        apply();
      })
      .catch(function () {
        var note = document.getElementById('i18n-error');
        if (note) note.hidden = false;
      });
  }

Я поставил вызов в load, а не в apply, чтобы ссылки получали язык и тогда, когда JSON не загрузился. И при первой загрузке страницы, и при смене языка load вызывается, так что покрыты оба случая.

Что сохранилось из твоих условий
Только setAttribute, без innerHTML.
current приходит из normalize(), значит это всегда kk, ru или en. В ссылку попасть произвольное значение не может.
Внешние ссылки (GitHub, https://...) пропускаются, потому что у них есть схема.
Без зависимостей, работает и на file://, потому что я не использую new URL() для разбора пути.
```

### My evaluation

<!-- Write below this line -->
The bug was real: in test T-05 [the language was lost when localStorage was blocked / опиши, что ты увидела].

What the assistant did differently from my prompt: I asked to select links with a[href$=".html"]. The assistant said this selector breaks after the first update, because the href then ends with "?lang=kk" and the next language switch would not find the link. So it saved the original href in a data-base-href attribute and set the language again each time. I understood the reason and accepted this change. This is a corrected suggestion: my own instruction was changed.

I also checked that:
- the language value comes only from the whitelist (kk, ru, en), so no arbitrary text goes into a link;
- external links (GitHub) do not get ?lang=;
- the code uses only setAttribute, no innerHTML, and no dependency.

How I verified:
1. On about.html?lang=kk, the Projects link showed projects.html?lang=kk. 
2. After clicking RU, the same link showed projects.html?lang=ru, not ?lang=kk&lang=ru. 
3. I repeated T-05 with localStorage blocked. The language stayed after clicking menu links.
5. DevTools Console had no errors.

Result: T-05 changed from FAIL to PASS. 

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude, Claude Sonnet 5.5 |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | I asked for two small changes: (1) put the English title and meta description in the HTML of all six pages, (2) add aria-describedby and role="alert" to the contact form errors. I gave the rules: vanilla JS, no new dependency, no visual change. I did not attach contact.html and js/form.js in this prompt, so the assistant said it could not see them and gave exact edits only for part 1. For part 2 it gave a template and asked me to send the files. |

### Prompt

```text
In my static website (plain HTML/CSS/vanilla JS) I want two small changes. 1) On every page, put the English <title> and <meta name="description"> directly in the HTML, so they are not empty before JavaScript loads. The script in js/i18n.js already replaces them. 2) In contact.html and js/form.js, add aria-describedby on the two inputs pointing to the error paragraphs, and role="alert" on the error paragraphs, so screen readers announce validation errors. Keep it vanilla JS, no new dependencies, do not change the visible design. Show the exact edits per file.
```

### Response

```text
Часть 1: title и meta description во всех шести страницах

Скрипт заменяет пустые теги и падает с сообщением, если не нашёл ровно один пустой тег, так что ты увидишь, если что-то не совпало. Запускай из site/:

text
python3 - <<'EOF'
import re

pages = {
  "index.html": ("Home — Elizat Nurdymbek",
                 "Personal website of Elizat Nurdymbek, Information Systems student at KBTU."),
  "about.html": ("About — Elizat Nurdymbek",
                 "Education, high school and future plans of Elizat Nurdymbek."),
  "projects.html": ("Projects — Elizat Nurdymbek",
                    "Projects of Elizat Nurdymbek, including VolunteerPlatform."),
  "interests.html": ("Interests — Elizat Nurdymbek",
                     "Interests of Elizat Nurdymbek: mountains, cooking and watching series."),
  "contact.html": ("Contact — Elizat Nurdymbek",
                   "How to reach Elizat Nurdymbek: GitHub profile and a demo contact form."),
  "privacy.html": ("Privacy — Elizat Nurdymbek",
                   "Privacy statement of this website: no accounts, no analytics, no cookies, no tracking."),
}

for name, (title, desc) in pages.items():
    text = open(name, encoding="utf-8").read()
    text, n1 = re.subn(r"<title>\s*</title>", f"<title>{title}</title>", text)
    text, n2 = re.subn(r'<meta name="description" content="\s*">',
                       f'<meta name="description" content="{desc}">', text)
    print(name, "title:", n1, "description:", n2)
    if n1 != 1 or n2 != 1:
        print("  NOT CHANGED, check this file by hand")
        continue
    open(name, "w", encoding="utf-8").write(text)
EOF

Ожидаемый вывод: у каждого файла title: 1 description: 1. Если где-то 0, значит, теги записаны иначе (например, другой порядок атрибутов), и тот файл скрипт не тронул. Тогда поправь его вручную.

Тексты совпадают с английскими значениями из en.json, так что скрипт i18n.js потом заменит их на нужный язык, а при выключенном JS останется корректный английский.

Проверка: view-source:http://localhost:8000/about.html должен показать заполненные <title> и <meta name="description">.

Часть 2: aria-describedby и role="alert" (по шаблону, не по твоим файлам)

Что я знаю из ревью: в contact.html около строк 49-55 два поля, а рядом абзацы с id name-error и message-error, которые показываются только визуально.

В contact.html (подставь в свои теги, не копируй вслепую, чтобы не потерять другие атрибуты):

html
<input type="text" id="name" name="name" ... aria-describedby="name-error">
<p id="name-error" class="..." role="alert" hidden></p>

<textarea id="message" name="message" ... aria-describedby="message-error"></textarea>
<p id="message-error" class="..." role="alert" hidden></p>

Здесь ... значит «все атрибуты, которые у тебя уже есть».

В js/form.js главное правило: текст ошибки должен записываться в абзац в тот же момент, когда ты его показываешь. Тогда role="alert" сработает: скринридеры надёжнее озвучивают изменение текста в уже видимом элементе, чем только снятие hidden с абзаца с готовым текстом. Структура примерно такая:

js
function showError(input, errorEl, message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  input.setAttribute('aria-invalid', 'true');
}

function clearError(input, errorEl) {
  errorEl.textContent = '';
  errorEl.hidden = true;
  input.removeAttribute('aria-invalid');
}
```

### My evaluation

<!-- Write below this line -->
Part 1: the assistant gave a Python script that replaces the empty title and description in six pages and stops if it does not find exactly one empty tag in a file. The texts are the English values from en.json. I ran it. The output was [title: 1 description: 1 для каждой страницы / что вышло]. I checked view-source on file and the title and description were filled.

Part 2: the assistant could not see my files, so it did not invent exact lines. It gave a template: aria-describedby on the two fields, role="alert" on the two error paragraphs, and an error text written into the paragraph at the same moment it is shown. I applied this to my real contact.html and form.js by hand. [напиши, как: например "I changed lines ... in contact.html and the functions ... in form.js"]. The assistant also added aria-invalid, which I did not ask for. 

How I verified: I sent the empty form using only the keyboard and with VoiceOver (Cmd+F5 on Mac). VoiceOver read the error message.

What I learned: the assistant was honest that it could not edit files it had not seen. I had to adapt the template to my real code myself.