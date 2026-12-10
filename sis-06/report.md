# SIS #06 — Report

**Name:** Nurdymbek Elizat
**Group:** Monday 16-19
**Date:** 2026/12/10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Event Seat Booking: students reserve seats for a free event |
| The feature (one line) | Book 1 to 4 seats with a nickname, with a limit of 10 seats |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | HTML and JavaScript, no framework |
| Low-code platform and plan | Google Sheets, free Google account |
| Assistant (tool) | Claude |
| Exact model (with its version, or `not displayed`) | Claude Sonnet 5.5|
| Environment (OS, browser, editor, runtime versions) | macOS, Visual Studio Code, Python 3.13.1, git 2.53.0 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->
My app is a small seat booking page for a free student event. The user is a student who wants to reserve seats for himself and his friends. The organizer has only 10 seats, so the app must not accept more bookings than that. Without the app, people write messages in a chat, and the organizer counts seats by hand. It is easy to make a mistake or to count one person two times.

The app has one feature: book 1 to 4 seats. The user writes a nickname and a number of seats. The app checks the input. If it is correct, the app saves the booking and shows how many seats are left. If it is not correct, the app shows a clear error message and does not change the list.

In scope: input checks, the seat limit, the duplicate name check, and the list of bookings. Out of scope: accounts, passwords, payments, cancelling one booking, and a shared server database. All names are fictional.

The application is designed as a local demonstration, not as a real ticketing service. It does not connect multiple users or synchronize bookings between different devices. The booking list is stored in the browser using localStorage, so the data remains available after refreshing the page in the same browser. The main goal of this project is to compare how the same booking rules can be implemented with JavaScript and with a low-code tool such as Google Sheets.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | When I enter a valid nickname and book 2 seats, I see a "Booked" message, and the booking is added to the list. | normal | Book 2 seats with the name Aruzhan. |
| AC2 | When I enter a valid nickname and book 1 seat, I see a "Booked" message, and the number of available seats decreases by 1. | normal | Book 1 seat with the name Dana. |
| AC3 | When I enter an empty nickname, I see an error message, and the booking list stays unchanged. | invalid input | Try to book 2 seats without a nickname. |
| AC4 | When I enter 0 or 5 seats, I see "Choose 1 to 4 seats", and the booking list stays unchanged. | invalid input | Try to book 0 seats and then 5 seats. |
| AC5 | When I enter a nickname that already has a booking, I see "This name already has a booking", and the booking list stays unchanged. | failure | Book seats with Aruzhan, then try again with " aruzhan ". |
| AC6 | When I try to book more seats than are available, I see an "Only X seats left" message, and the booking list stays unchanged. | failure | Leave 3 seats available and try to book 4 seats. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Name: text, 2-20 letters, digits or spaces (outer spaces are removed). Seats: whole number from 1 to 4. |
| Outputs | Booked: N seat(s) for NAME. Seats left: X, or one error message |
| Rules | Checked in this order: name, seats, same name again (any letter case), free seats. Total capacity is 10. An error changes nothing. |
| Error feedback | Enter a name (2-20 letters or digits); Choose 1 to 4 seats; This name already has a booking; Only X seats left. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | Aruzhan, 2 (empty list) | Booked: 2 seat(s) for Aruzhan. Seats left: 8 |
| 2 | Sara, 5 | Choose 1 to 4 seats |
| 3 | empty name, 2 | Enter a name (2-20 letters or digits) |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.js` | Checks the name and the number of seats |
| Core logic | `code/logic.js`: `book` | Checks duplicates and free seats, makes the new list |
| User-facing output | `code/ui.js` | Shows messages and the list, saves it in `localStorage` |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python3 -m http.server 8000
```

### 3.3 Demonstration

`evidence/code-demo.png` and `evidence/code-demo-3.png` show successful bookings (`Elya: 2` and `Danial: 3`) with updated seats left (`8 of 10` and `5 of 10`), while `evidence/code-demo-2.png` shows the error message `This name already has a booking` without changing the list.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I asked Claude to help me create a simple event seat booking application using HTML and JavaScript. | To understand how to organize the application and implement the booking feature. |
| 2 | edit | I changed python to python3 in the run command. | I use macOS. |
| 3 | decision | I decided to use a maximum capacity of 10 seats and allow each booking to reserve 1 to 4 seats. | To keep the booking rules simple and easy to test. |
---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| Platform | Google Sheets |
| Plan (free and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `bookings.csv`, `booking.xlsx` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Column A is `Name`, column B is `Seats`. One row is one booking try. |
| Rules | A nested `IF` formula in column C checks the rules in the contract order. Capacity `10` is in cell `H2`. |
| Outputs | Column C shows the message. Column D keeps the accepted seats. |
| Sample data | Fictional names from the test cases T1–T8. |
| Expressions | `IF`, `REGEXMATCH`, `ISNUMBER`, `SUMPRODUCT`, `SUM` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| No built-in `Reset list` button in the sheet. | Select and delete the test rows in columns `A:B` (or drag-fill `C2:D2` down again) to clear bookings and reset remaining seats to `10`. |
| Editing an earlier row in `A` or `B` can change cumulative seat counts and duplicate checks for rows below it. | Enter bookings sequentially from top to bottom and avoid editing past rows once accepted; if a fix is needed, adjust or clear rows from that point downward. |
| Formulas in columns `C` and `D` must be copied down manually to each new row. | Drag `C2:D2` down through row `30` in advance so new entries are evaluated automatically. |
| RE2 regular expressions in Google Sheets did not accept `\p{L}\p{N}` inside character classes (`#REF!`). | Use an explicit character range `[A-Za-zА-Яа-яЁё0-9 ]` inside `REGEXMATCH`. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->
- **Mocked / manual reset action:** There is no interactive `Reset list` button; resetting the booking state is simulated by manually clearing input cells `A2:B30`.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Aruzhan, 2 | Booked, seats left 8 | `Booked: 2 seat(s) for Aruzhan. Seats left: 8` | PASS | `Booked: 2 seat(s) for Aruzhan. Seats left: 8` | PASS |
| T2 | boundary | Dana, 1 | Booked, seats left 7 | `Booked: 1 seat(s) for Dana. Seats left: 7` | PASS | `Booked: 1 seat(s) for Dana. Seats left: 7` | PASS |
| T3 | boundary | Timur, 4 | Booked, seats left 3 | `Booked: 4 seat(s) for Timur. Seats left: 3` | PASS | `Booked: 4 seat(s) for Timur. Seats left: 3` | PASS |
| T4 | boundary | Sara, 0 | Choose 1 to 4 seats | `Choose 1 to 4 seats` | PASS | `Choose 1 to 4 seats` | PASS |
| T5 | boundary | Sara, 5 | Choose 1 to 4 seats | `Choose 1 to 4 seats` | PASS | `Choose 1 to 4 seats` | PASS |
| T6 | invalid | empty name, 2 | Enter a name (2-20 letters or digits) | `Enter a name (2-20 letters or digits)` | PASS | `Enter a name (2-20 letters or digits)` | PASS |
| T7 | repeated | " aruzhan ", 1 | This name already has a booking | `This name already has a booking` | PASS | `This name already has a booking` | PASS |
| T8 | error | Ali, 4 | Only 3 seats left | `Only 3 seats left` | PASS | `Only 3 seats left` | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->
I used a read-only review prompt and provided the assistant with the contents of `index.html`, `validation.js`, `logic.js`, and `ui.js`. I explicitly instructed it not to edit, rewrite, create, or delete any files. I asked it only to analyze correctness, security, maintainability, testing, and failure handling, and to report possible issues with explanations and verification steps. After the review, I checked `git status --short` to verify that no project files had been automatically changed.

What you sent, exactly:

```text
I have a small Event Seat Booking application built with HTML and JavaScript. Please review the code below as a software engineering reviewer.

**Important: READ-ONLY REVIEW**
- Do not edit, rewrite, create, or delete any files.
- Do not suggest that you apply changes automatically.
- Only analyze the code and report your findings.
- If you are unsure whether something is a real problem, say so.

Please review these five areas:

1. **Correctness:** Do the booking rules work correctly? Check name validation, seat validation, duplicate names, and the maximum capacity of 10 seats.
2. **Security:** Check user input handling, possible XSS issues, and localStorage usage.
3. **Maintainability:** Is the code structure clear? Are responsibilities separated properly?
4. **Testing:** What important normal, boundary, invalid, repeated, or error cases are missing?
5. **Failure handling:** What happens if localStorage is unavailable, contains invalid data, or saving fails?

For each finding, provide:
- A short description of the possible issue.
- The affected file and relevant code section.
- Why it could be a problem.
- A simple way to verify whether it is a real issue.

Separate confirmed problems from possible concerns. Do not claim that you ran tests unless you actually ran them.

At the end, provide a short overall assessment. Do not modify the code.
```

The answer, pasted unedited:

```text
1. Correctness
Finding 1 — Unexpected numeric formats are accepted
- File: validation.js
- Code: const seats = Number(raw.trim());
- Issue: Number() accepts formats such as "2e0" and "0x2". These are converted to the number 2 and pass the integer check.
- Why it matters: The application may accept input formats that users do not expect in a seat booking form.
- How to verify: Try entering 2e0 and 0x2 in the Seats field.
Finding 2 — Stored booking data is not fully validated
- File: ui.js
- Code: return Array.isArray(data) ? data : [];
- Issue: The application checks whether the stored value is an array, but does not validate the objects inside it.
- Why it matters: Invalid entries may cause incorrect seat calculations or errors during rendering.
- How to verify: Place an invalid entry such as null inside the sis06-bookings localStorage value, then reload the page.
2. Security
Finding 3 — User-provided names are displayed safely
- File: ui.js
- Code: li.textContent = \$: $`;`
- Observation: The application uses textContent instead of innerHTML to display booking information.
- Assessment: This is a good security practice because user-provided text is treated as text rather than HTML.
- How to verify: Enter a nickname containing HTML-like characters and check that it is displayed as text.
Finding 4 — Browser storage is not protected from manual modification
- File: ui.js
- Code: localStorage.getItem(KEY)
- Issue: Users can modify localStorage through browser developer tools.
- Why it matters: A user can change booking information or seat counts locally.
- Assessment: This is a limitation of the current client-side design. The application has no server-side database or trusted booking authority.
- How to verify: Inspect and modify the sis06-bookings value in browser developer tools.
3. Maintainability
Finding 5 — Code responsibilities are separated
- Files: validation.js, logic.js, ui.js
- Observation: Input validation, booking rules, and user interface operations are separated into different files.
- Assessment: This structure makes the application easier to understand and maintain.
- Possible improvement: Add automated tests for validateName, validateSeats, and book.
4. Testing
Finding 6 — Automated tests are not included in the provided code
- Files: All JavaScript files
- Issue: The provided code does not include automated test files.
- Why it matters: Manual testing may not detect regressions after code changes.
- How to verify: Inspect the project directory for test files and test commands.
Important cases to test include:
- Empty nickname.
- Nickname with leading and trailing spaces.
- Duplicate nickname with different letter case.
- Seat values 0, 5, and 2.5.
- Booking when only 3 seats remain.
- Invalid data stored in localStorage.
5. Failure handling
Finding 7 — Reset does not check whether saving succeeds
- File: ui.js
- Code:
  bookings = [];
  save();
  show("List cleared", false);
- Issue: The application displays "List cleared" even if save() returns false.
- Why it matters: The old booking list may remain in localStorage and reappear after reloading the page.
- How to verify: Make localStorage unavailable, click Reset list, and reload the page.
Finding 8 — A booking remains in memory when saving fails
- File: ui.js
- Code: bookings = result.bookings; followed by const saved = save();
- Issue: The application updates the in-memory booking list before checking whether saving succeeds.
- Why it matters: The page may show a booking that will disappear after a reload. The message does indicate that it was not saved, but the displayed state can still be confusing.
- How to verify: Make localStorage unavailable, try to book seats, and compare the current page with the page after reloading.

Overall assessment
The application has a clear structure and implements the main booking rules in a separate logic file. Using textContent is a good practice for displaying user input safely. However, there are weaknesses in stored-data validation and failure handling. In particular, the Reset operation does not check whether saving succeeds, and the application does not validate individual entries loaded from localStorage. Automated tests would also improve confidence in the implementation. The application is suitable for a small local demonstration, but it should not be treated as a reliable multi-user booking system.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Seats accepts 2e0 and 0x2 | correctness | Typed 2e0 and 0x2 in Seats | confirmed | `code/validation.js:11`, both were booked as 2 seats |
| 2 | Stored data is not fully checked | failure handling | Put `[null]` in localStorage, reloaded | confirmed | `code/ui.js:8`, `TypeError` at `b.seats` |
| 3 | Names are shown safely | security | Stored name `<b>test</b>`, reloaded | unsupported | `code/ui.js:35`, shown as text; this is not a defect |
| 4 | User can edit localStorage | security | Changed seats to 100 | confirmed | `code/ui.js:8`, page showed `Seats left: -90 of 10` |
| 5 | Code is separated into files | maintainability | Opened `code/` | plausible | `validation.js`, `logic.js`, `ui.js` |
| 6 | No automated tests | testing | Looked in `code/` | plausible | No test files in `code/` |
| 7 | Reset does not check saving | failure handling | Blocked `setItem`, Reset, reload | confirmed | `code/ui.js:51`, `List cleared` was shown, but old booking came back after reload |
| 8 | Unsaved booking stays on screen | failure handling | Blocked `setItem`, booked, reload | confirmed | `code/ui.js:44`, `"not saved"` shown, booking gone after reload |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** In `sis-06/code/validation.js` (`validateSeats`), I trimmed the raw input and replaced numeric parsing (`Number(...)` + range/integer check) with a strict single-digit regex `/^[1-4]$/` before converting to `Number(text)`. This prevents non-decimal number formats such as scientific notation (`2e0`) and hexadecimal literals (`0x2`) from being accepted as `2` seats while keeping valid `1–4` inputs working.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/validation.js b/sis-06/code/validation.js
index 561e45d..efd796f 100644
--- a/sis-06/code/validation.js
+++ b/sis-06/code/validation.js
@@ -8,9 +8,9 @@ function validateName(raw) {
 }
 
 function validateSeats(raw) {
-  const seats = Number(raw.trim());
-  if (!Number.isInteger(seats) || seats < 1 || seats > 4) {
+  const text = raw.trim();
+  if (!/^[1-4]$/.test(text)) {
     return { ok: false, error: "Choose 1 to 4 seats" };
   }
-  return { ok: true, value: seats };
+  return { ok: true, value: Number(text) };
 }
```

The re-test (the real output, or the T-cases run again and their results):

```text
Re-test after reload:
- Entered `2e0` in Seats -> rejected with "Choose 1 to 4 seats" (not booked)
- Entered `0x2` with another name in Seats -> rejected with "Choose 1 to 4 seats" (not booked)
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** In sis-06/code/ui.js (load), after checking Array.isArray(data), I added .filter(...) so only non-null objects with a string name and an integer seats count from 1 to 4 are kept. This prevents TypeError crashes when malformed entries like [null] are stored in localStorage and reloaded.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/ui.js b/sis-06/code/ui.js
index 6c994df..a9213eb 100644
--- a/sis-06/code/ui.js
+++ b/sis-06/code/ui.js
@@ -5,7 +5,8 @@ const el = (id) => document.getElementById(id);
 function load() {
   try {
     const data = JSON.parse(localStorage.getItem(KEY) || "[]");
-    return Array.isArray(data) ? data : [];
+    if (!Array.isArray(data)) return [];
+    return data.filter((b) => b && typeof b.name === "string" && Number.isInteger(b.seats) && b.seats >= 1 && b.seats <= 4);
   } catch {
     return [];
   }
(END)
```

The re-test (the real output, or the T-cases run again and their results):

```text
Re-test in Safari Console:
- Ran: localStorage.setItem("sis06-bookings","[null]"); location.reload()
- Console output: no TypeError; page rendered cleanly with invalid entry filtered out
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Booking records (names and seat counts), remaining seat capacity (10 seats total, 1–4 per booking), status/error messages, and state integrity (`localStorage` in `code/` and the Google Sheet in `lowcode/`). |
| Trust boundaries | In `code/`: user form inputs (`Name`, `Seats`) and `localStorage` data cross into client-side validation (`validation.js`), booking logic (`logic.js`), and DOM rendering (`ui.js`). In `lowcode/`: cell inputs cross into Google Sheets formula evaluation and sharing/access controls. |
| Attack surfaces | In `code/`: `Name` and `Seats` fields, `Book seats` and `Reset list` buttons, and browser `localStorage` (`sis06-bookings`). In `lowcode/`: editable sheet cells and `Share` / `General access` permissions. |
| Likely misuse | Requesting `< 1` or `> 4` seats or unusual inputs (`2e0`, `0x2`, `-1`), reusing names across entries, exceeding the `10`-seat total, editing `localStorage` directly (e.g., `100` seats or `[null]`), or tampering with cells/formulas in the sheet. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Long name and seats `-1` in both versions | ok | Error messages shown, nothing booked |
| Injection or XSS | `<script>alert(1)</script>` in `Name`; `textContent` in `ui.js`; `grep` | ok | Name rejected, no alert, no `innerHTML` or `eval` |
| Permissions | Edited `sis06-bookings` in the browser | issue | `Seats left: -90 of 10` before Fix 2; the user can still edit the list |
| Public sharing | Google Sheets `Share` -> `General access` | ok | Anyone with the link access was enabled. This creates a risk of unauthorized access or modification if the link is shared. The spreadsheet contains only fictional test data, but restricted access would be safer.|
| Secrets | `grep` in `code/` and `lowcode/` | ok | No matches |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static checking of source code without running the app, looking for unsafe patterns or hardcoded secrets. | Ran `grep` on `sis-06/code` for `innerHTML`, `eval(`, `document.write` and on `sis-06/code` and `sis-06/lowcode` for secret/token keywords. | No dangerous sinks or hardcoded secrets found. |
| DAST | Dynamic testing of the running app and sheet by entering invalid or hostile inputs through the UI. | Applied hostile input to my own app and my own sheet: `<script>alert(1)</script>`, a 200-character string, and `-1` seats (plus `=1+1` in Sheets). | All rejected (error messages shown, no script executed, nothing booked). |
| SCA | Reviewing external libraries and dependencies included in the project for known vulnerabilities. | Inspected `sis-06/code/index.html` to check linked scripts and external dependencies. | Only the three local JS files (`validation.js`, `logic.js`, `ui.js`) are linked; no third-party dependencies. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

I used Claude in a web chat. It could read the text that I sent. It wrote and ran code in its own temporary environment, not on my computer, and it had no access to my repository. I copied the files myself. The app does not call any AI model, so text typed by a user in the app does not reach a model as instructions. If I paste user text or code comments into a chat for review, a model could read them as instructions.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 10 | 15 |
| Implementation | 35 | 25 |
| Debugging | 15 | 10 |
| Testing | 20 | 15 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | §5 test table (`T1`–`T8`) and `evidence/code-tests.png` |
| Customization | Full control over UI layout, styling, buttons (`Book seats`, `Reset list`), and validation logic in code | Limited to cell layout, text messages, and formula conditions (`IF`, `REGEXMATCH`, `SUMPRODUCT`) | `code-demo.png` UI vs. `booking.xlsx` sheet (`A1:H2`, `C2:D30`) |
| Maintainability | Three small JS files; no automated tests | One long nested formula in column C and a helper formula in D, copied down to row 30 | `code/validation.js`, `logic.js`, `ui.js`; `lowcode-rules.png` |
| Security controls | Client-side validation and `localStorage` state; no server-side auth or access control | Sheet-level sharing permissions (`Share` settings) and cell/formula visibility; input cells `A:B` are directly editable | `booking.xlsx` share button and open `A:B` input columns |
| Portability / versioning | Text files, changes are visible in `git diff` | CSV has no formulas; `.xlsx` changes are not readable in `git diff` | Fix commits `8c4d06a`, `ed35018`; files in `lowcode/` |
| Cost | Free local development stack and open-source/standard web tooling | Free Google account (`Google Sheets`), no paid add-ons or built-in AI credits used | §4.1 platform table (`free Google account`, `no` built-in AI) |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->
For this seat-booking feature, I selected the **code-based** approach. Even though the low-code Google Sheet took slightly less time to set up and build (65 minutes vs. 80 minutes), the code version provides deterministic input validation (`validateSeats` and `validateName`), safer XSS handling via `textContent`, modular separation across `validation.js`, `logic.js`, and `ui.js`, and cleaner error recovery when storage data is malformed. In contrast, the low-code sheet exposes editable formula cells and relies on manual spreadsheet discipline, making the code implementation much more reliable and maintainable for enforcing strict booking rules.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Finding 1 (`2e0`, `0x2` accepted), Finding 2 (`[null]` broke the page), Finding 7 (Reset did not clear when saving failed), Finding 8 (unsaved booking stayed on screen) |
| Fixes | Finding 1 (`8c4d06a`), Finding 2 (`ed35018`) |
| Remaining limitations | Findings 7 and 8 are not fixed; no automated tests |
| Residual security risks | `localStorage` can be edited by the user; sheet cells can be edited by anyone with edit access |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

--- The application is ready for a small local demonstration, but it is not ready for real event booking. The main booking rules passed the eight common test cases, and two confirmed issues were fixed: unexpected numeric formats and invalid stored entries. However, Findings 7 and 8 show that the application does not fully handle storage failures. Automated tests are also still missing. These limitations should be addressed before using the application for real bookings.

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

AI helped me a lot during this project because I did not have to start everything from zero. It helped me create the first version of the Event Seat Booking application, organize the code into separate files, prepare the feature contract, and develop test cases. It also helped me create the Google Sheets version and understand how its formulas should work.

However, I learned that AI-generated code is not always correct. For example, the first version accepted unusual inputs such as `2e0` and `0x2`, even though users should only enter a number from 1 to 4. Another problem appeared when localStorage contained `[null]`, which could cause the application to crash. I also found that some AI review findings were not actual defects but descriptions of good practices.

I did not rely only on AI's answers. I tested the application myself using the T1–T8 test cases, checked the results in the browser and Google Sheets, and used DevTools and `grep` to inspect the code. I also checked how the application behaved with incorrect data. This project taught me that AI is useful for development, but every important result must be tested and verified by the developer.

**Next improvement:** Improve storage failure handling so the application does not show an incorrect booking list when localStorage saving fails. Add automated tests for validation, booking rules, and storage errors.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude, 2026-12-10|
| Exact model | Claude Sonnet 5.5 |
| Prompt (summary) | I asked Claude to help plan and develop a small event seat booking application. |
| Output I used | The initial part of code in code/, the feature contract, Google Sheets formulas |
| Problems I found in it | The original input validation accepted values such as 2e0 and 0x2. The application could crash when localStorage contained [null]. The Reset operation could also display a success message even when saving the updated data failed. |
| Changes I made | I changed the local server command from python to python3 for my macOS environment. I also implemented fixes for the input validation and invalid stored-data issues. |
| Verification sources | Manual browser and Google Sheets tests (T1–T8), browser DevTools, and grep checks. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-10 |
| Exact model | GPT-6 |
| Prompt (summary) | I requested a read-only review of the application, focusing on correctness |
| Output I used | The explanations of potential issues, and suggested steps for reproducing and checking them.|
| Problems I found in it | Findings 3 and 5 described existing good practices rather than actual defects. I therefore treated them as positive observations, not bugs. Some findings also required manual verification before being classified as confirmed. |
| Changes I made | I implemented fixes for findings 1 and 2: stricter seat input validation and safer handling of invalid localStorage entries. |
| Verification sources | The files in code/, manual browser tests, browser DevTools, and checks of the application after applying the fixes. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
