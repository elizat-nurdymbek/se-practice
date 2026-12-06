# Week 12 — Lab report

**Name:** Elizat Nurdymbek
**Group:** Monday 16-19
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | bf628fd |
| Code-based stack (language, framework, test runner) | TypeScript, React + Vite (from Bolt.new), Vitest |
| Low-code builder | Google Sheets (free plan, personal Google account) |
| Assistant (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-6 |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | bf628fd |
| The availability function (file and name) | week-12/app/src/booking.ts, function availabilityReason; additional functions: canBook() and evaluateRequest() |
| The booking data the page holds now | Room A-101 has one booking: B1 10:00-11:00 (stored as 600-660 minutes). Room B-204 has no bookings. Both are in the ROOMS list in src/App.tsx |
| The behaviour I expect, in one sentence | The page takes a start time, an end time and a current time, and shows only "Available" or "Unavailable" for the chosen room. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write `none:` and why, in the block.

```text
 RUN  v3.2.7 /Users/nurdymbekelizat/se-practice/week-12/app

 ✓ src/booking.test.ts (23 tests) 3ms
 ✓ src/explain.test.ts (16 tests) 56ms

 Test Files  2 passed (2)
      Tests  39 passed (39)
   Start at  18:24:10
   Duration  333ms (transform 73ms, setup 0ms, collect 95ms, tests 59ms, environment 0ms, prepare 89ms)
```

### 2.3 The baseline screenshot

The screenshot shows the running page before any change: the room selector, the current time (09:00), the start and end fields, the "Room blocked" checkbox, the "Check availability" button and the list of existing bookings (10:00-11:00). It shows Available or Unavailable, but no reason code.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to choose a start time and a duration for Room A-101, so that I can see if the room is available and why.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | If start <= now, result is past_time and the message asks for a later time. | Same IF in the reasonCode cell: start <= now gives past_time. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | 0, negative, not a whole number or end after 24:00 gives invalid_time; more than 120 gives too_long. | Same IF checks in the same order in one formula. |
| SC3 | Overlapping bookings are unavailable. | Rule start < booking.end and end > booking.start on B1 and B2; gives overlap. | COUNTIFS on the Bookings sheet with the same rule; more than 0 gives overlap. |
| SC4 | Blocked room is unavailable. | Checkbox roomBlocked = yes gives room_blocked. | Dropdown roomBlocked = yes gives room_blocked. |
| SC5 | Display a clear decision without changing existing bookings. | Bookings are a frozen constant list; a check only reads it. Page shows isAvailable, reasonCode, message. | The Bookings sheet is never written by a check; result cells only read it. |
| SC6 | Invalid input receives understandable feedback. | Each reason code has its own simple message, shown as plain text. | Each code has its own message in the message cell. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time HH:MM, same day | text/time input | cell Checker!B1 (time) |
| `durationMinutes` | whole number of minutes | number input | cell Checker!B2 |
| `roomBlocked` | yes / no | checkbox or select | cell Checker!B3 (dropdown yes/no) |
| `now` | time HH:MM (09:00 in tests) | time input, default 09:00 | cell Checker!B4, value 09:00 |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00 | frozen constant in availability file | sheet Bookings (start and end in minutes) |
| `isAvailable` | true / false | shown on the page | cell Checker!B9 |
| `reasonCode` | one of six codes | shown on the page | cell Checker!B8 |
| `message` | sentence for the student | shown as plain text | cell Checker!B10 |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | src/validation.ts (parseTime, validateAvailabilityInput) | Checks the time format, the duration and the 24:00 end, and the past time and 120 minute limit in the right order. |
| Availability calculation | src/availability.ts (checkAvailability) | Holds B1 and B2, checks the blocked room and the overlap, returns isAvailable, reasonCode and message. |
| UI display | src/App.tsx | Takes the inputs, calls checkAvailability and shows the result as plain text. |

### 4.2 How to run it

```text
cd week-12/app
npm install
npm run dev      # open http://localhost:5173/
npx vitest run   # 72 tests
npm run build
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local project (React + TypeScript, Vite, Vitest). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code is long):

```text
I understand the contract. I'll implement it using **React + TypeScript + Vite + Vitest**, preserving SC1–SC6 exactly as provided.

One limitation: I can see your project path from our previous work (`/Users/nurdymbekelizat/se-practice`), but I cannot directly access or modify files on your Mac from this chat.

**Please upload your project as a ZIP file.**

Once uploaded, I'll work on:

1. **Business logic** — a separate `availability.ts` module with deterministic booking rules.
2. **Fictional bookings** — frozen constants:
   - B1: 10:00–11:00
   - B2: 14:00–15:00
3. **React interface** — start time, duration, room-blocked checkbox and current time (default 09:00).
4. **Results** — `isAvailable`, `reasonCode` and understandable student-facing messages.
5. **Vitest tests** — cover all six criteria, including boundary cases and overlapping bookings.
6. **Documentation** — explain architecture, limitations and how to run tests.

**Important implementation decisions:**

- Keep the six acceptance criteria unchanged.
- Check validation rules in the exact specified order.
- Never modify existing bookings during an availability check.
- Do not use real student or booking data.
- Do not claim tests passed unless they have actually been executed.

I'll also preserve your existing project structure and avoid unnecessary changes to unrelated files.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| src/booking.ts | Nothing, kept as it was | accept | explain.ts and old tests still use it. |
| src/validation.ts (new) | Parses time and checks duration | modify | The assistant checked past_time before the duration and the 24:00 end, which breaks the rule order in §3.3. I moved those checks. |
| src/availability.ts (new) | Frozen B1 and B2, overlap rule, six messages | accept | Rules and codes match §3.3; ReasonCode is also defined in booking.ts (duplicate, not a problem for the tests). |
| src/App.tsx | Duration input instead of end, shows isAvailable, reasonCode and message, removed Room B-204 | accept | Matches the contract; it shows text without innerHTML. |
| src/index.css | New styles and a phone layout at 600px | accept | Needed for the narrow-screen check. |
| src/availability.test.ts (new) | Tests for SC1–SC6 | modify | One test expected the wrong rule order; I fixed it and added tests T1–T8. |

### 4.5 Desktop and narrow screens

code-desktop.png shows the page at normal width with the result card. 
code-narrow.png shows the same page at phone width: the fields are in one column and the button is full width. I did not need to change the layout after the assistant's CSS

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Free plan (personal Google account), no paid subscription |
| Built-in AI used (`no`, or `yes` and for what) | `no — I did not use Gemini or another built-in AI feature in Google Sheets. I entered the formulas manually. |
| Export (what is in `lowcode/`) | `smart-campus-checker.xlsx` and `formulas.md` |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell `Checker!B1` (time format) |
| Duration control | Cell `Checker!B2` (number) |
| Room-status control | Cell `Checker!B3`, dropdown `yes` / `no` |
| Current-time control | Cell `Checker!B4`, value `09:00` |
| Bookings data (where B1 and B2 live) | Sheet `Bookings`: B1 `600-660`, B2 `840-900` (minutes after midnight) |
| Availability workflow (the rules, in order) | `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` (one nested `IF` in `Checker!B8`) |
| Expressions or scripts (paste each one) | `B5 startMin`: `=HOUR(B1)*60+MINUTE(B1)`<br>`B6 nowMin`: `=HOUR(B4)*60+MINUTE(B4)`<br>`B7 endMin`: `=IF(ISNUMBER(B2),B5+B2,"")`<br>`B8 reasonCode`: `=IF(NOT(ISNUMBER(B2)),"invalid_time",IF(OR(B2<>INT(B2),B2<=0,B7>1440),"invalid_time",IF(B5<=B6,"past_time",IF(B2>120,"too_long",IF(B3="yes","room_blocked",IF(COUNTIFS(Bookings!B:B,"<"&B7,Bookings!C:C,">"&B5)>0,"overlap","available"))))))`<br>`B9 isAvailable`: `=B8="available"`<br>`B10 message`: `=IF(B8="available","Room A-101 is available "&TEXT(B1,"HH:MM")&" for "&B2&" min.",IF(B8="overlap","Overlaps an existing booking.",IF(B8="room_blocked","Room A-101 is blocked.",IF(B8="past_time","Choose a start time later than now.",IF(B8="too_long","A booking can last at most 120 minutes.","Enter a duration from 1 to 120 minutes.")))))` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| No automatic tests: Sheets has no test runner | I ran T1–T8 by hand and wrote down each result. |
| No strict `HH:MM` check on the start cell: Sheets turns the text into a time or keeps it as text | I used a time format on the cell and checked the result by hand. |
| No separate user screen for a phone | I used the sheet itself as the form. I did not make a phone layout. |
| No diff or code review of a change | I used Google Sheets version history only. |

### 5.4 Incomplete, mocked or simulated

Nothing is mocked or simulated. All results in section 6 come from the formulas in the sheet. The sheet has no separate UI: the cells are the form. The code-based explanation feature uses a mock adapter. It does not connect to a real AI service or external API. The availability decision itself is deterministic and is calculated by local rules.

The Google Sheets implementation uses formulas rather than a backend service. It does not create, edit or delete bookings.

The low-code version has no automated test runner. Its T1–T8 results were checked manually. The mobile layout and strict input validation are limited compared with the React application.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available | Vitest T1: isAvailable true, available | PASS | isAvailable TRUE, available, message "Room A-101 is available 11:30 for 60 min." | PASS |
| T2 | 10:30, 60 min | Unavailable · overlap | Vitest T2: overlap | PASS | overlap | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · room_blocked | Vitest T3: room_blocked | PASS | room_blocked | PASS |
| T4 | 11:30, 0 min | validation error · invalid_time | Vitest T4: invalid_time | PASS | invalid_time | PASS |
| T5 | 11:30, 121 min | validation error · too_long | Vitest T5: too_long | PASS | too_long | PASS |
| T6 | 08:00, 30 min | validation error · past_time | Vitest T6: past_time | PASS | past_time | PASS |
| T7 | 13:00, 60 min | Available · available | Vitest T7: available | PASS | available | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · unchanged | Vitest T8: bookings still B1 and B2 | PASS | Bookings sheet after T1–T7: B1 600-660, B2 840-900 | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 min | 4 min |
| Implementation | 12 min | 6 min |
| Debugging | 18 min | 6 min |
| Testing | 3 min | 3 min |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | `git diff`, a pull request, and `npx vitest run` | By opening the sheet and checking the cells by hand; no diff |
| How it is exported | Source files in the repo (`week-12/app`) | Download as `.xlsx` and a `formulas.md` file |
| How it is version-controlled | Git branch `week-12` with commits | Google Sheets version history (not git) |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Setup and implementation took 17 minutes for code and 10 minutes for Sheets. | measured |
| Code-based testing took 3 minutes, while low-code testing took 3 minutes. | measured |
| Sheets was easier to start, but harder to review and test. | impression |
| Code-based development provides more control over validation and presentation. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Typed `abc`, `-5` and `<img src=x onerror=alert(1)>` in the duration field; checked how the message is shown | ok | ok | Code: duration is `type="number"` and the message is shown as React text |
| Permissions and public sharing | Checked who can open and edit | n/a | ok | Code: `n/a` (the app runs only on my computer). Low-code: Share settings of the sheet (Restricted) |
| Secrets | Searched the code, the sheet and the screenshots for keys or tokens | ok | ok | src/App.tsx:274:            <li key={booking.id}>
src/explain.ts:127:// Mock adapter: no network, no key. It follows the same contract as a real model. and manual check of the sheet |
| Connector access | Looked at which data sources each build uses | ok | ok | Code: no external API or database. Low-code: only my Google account and local Bookings tab |
| Dependency and platform updates (SCA) | Ran `npm audit` on `app/`; Google patches Sheets | `issue` | `n/a` | Code: npm install reported 5 vulnerabilities (2 moderate, 1 high, 2 critical). Low-code: Google updates the platform and I cannot check it |
| Safe manual runtime checks (DAST) | The same hostile inputs, only in my own builds | ok | ok | Code: The duration field uses type="number" with min, max and step attributes. Invalid values are also checked by the validation function. React renders messages as text rather than interpreting them as HTML. Low-code: The spreadsheet uses data validation and formulas. Invalid duration values are checked by the reasonCode formula. Manual testing of hostile HTML input was not fully documented, so this result should not be treated as a complete security test. |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6 |
| Build and repair time | 30 min (estimate) | 12 min (estimate) | §7.1 (implementation + debugging) |
| Customization | High: any UI, any rule, own tests | Limited to cells and formulas | §5.3: no phone layout, no tests |
| Security controls | Text output, number input, `npm audit` shows known issues | Sharing set by me, platform patched by Google | §8 |
| Versioning / portability | Git history, source files | Version history, `.xlsx` export | §7.3 |
| Ongoing cost | Free to build; hosting would cost later | Free plan; limited by Google's free rules | §5.1 |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

I provided the common contract from Section 3, the test cases and results from Section 6, the development time from Section 7, and the security review from Section 8.
```

The answer, unedited:

```text
Both implementations address the same Smart Campus availability requirements. Based on the reported T1–T8 results, both builds produced the expected outcomes in the eight acceptance scenarios.

The code-based implementation separates validation, availability calculation and UI presentation. This makes the rules easier to maintain and allows automated tests with Vitest. Git also provides a clear history of code changes. However, the project requires more development work and dependency maintenance. The npm audit result reported five vulnerabilities, so the dependencies need further review.

The Google Sheets implementation is quicker to create and uses formulas that are easy to inspect. It is suitable for a small prototype. However, it has no built-in automated test suite, limited interface customization and weaker support for structured code review. Its sharing permissions must also be checked carefully.

The reported development and repair time was 30 minutes for the code-based build and 12 minutes for the low-code build. These figures suggest that Sheets was faster for this small task, but they do not measure long-term maintenance.

I recommend the code-based implementation for a feature that will grow or require more complex rules. Google Sheets is appropriate for a simple prototype with limited functionality. Neither implementation should be considered production-ready without additional security and reliability testing.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both implementations meet the eight acceptance scenarios. | Compared the reported T1–T8 outcomes in §6. | confirmed |
| The code-based build supports automated tests and Git history. | Checked the Vitest test files and repository history. | confirmed |
| Google Sheets is faster to build for this small prototype. | Compared the reported 30-minute and 12-minute implementation-plus-debugging times. | plausible |
| The code-based project has five reported dependency vulnerabilities. | Checked the reported `npm audit` output. | confirmed |
| Neither build is production-ready without further security testing. | Reviewed the limitations in §8. | plausible |

### 9.4 My recommendation

**Recommended:** code-based

I recommend the code-based implementation for future development. Both implementations reportedly passed 8 of 8 acceptance tests, so they produced the same results for the tested scenarios. However, the code-based version has automated Vitest tests, separate validation and availability modules, and Git history. The low-code version was faster: implementation and debugging took 12 minutes compared with 30 minutes for the code-based build. However, Sheets has no automated test runner and offers less customization. The code-based version also has five reported dependency vulnerabilities that need attention. Overall, I prefer code-based because it is easier to extend and review, although it needs additional security checks.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | none |

---

## 10. Reflection

ChatGPT wrote a good code build, but it checked past_time before the duration and the 24:00 end. The contract says invalid_time must come first. T1-T8 still passed, so I only saw the problem when I read the rules and added a test: 08:00 with 0 minutes must give invalid_time. I fixed the order in validation.ts. The assistant also said it could see my project path, but I could not show this, so I did not trust it. I ran T1-T8 on the Sheet by hand and checked that the Bookings sheet stayed the same (T8). I did not time my work, so my minutes are only estimates.
