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
python -m http.server 8000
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
| T1 | normal | Aruzhan, 2 | Booked, seats left 8 | `Booked: 2 seat(s) for Aruzhan. Seats left: 8` | Pass | `Booked: 2 seat(s) for Aruzhan. Seats left: 8` | Pass |
| T2 | boundary | Dana, 1 | Booked, seats left 7 | `Booked: 1 seat(s) for Dana. Seats left: 7` | Pass | `Booked: 1 seat(s) for Dana. Seats left: 7` | Pass |
| T3 | boundary | Timur, 4 | Booked, seats left 3 | `Booked: 4 seat(s) for Timur. Seats left: 3` | Pass | `Booked: 4 seat(s) for Timur. Seats left: 3` | Pass |
| T4 | boundary | Sara, 0 | Choose 1 to 4 seats | `Choose 1 to 4 seats` | Pass | `Choose 1 to 4 seats` | Pass |
| T5 | boundary | Sara, 5 | Choose 1 to 4 seats | `Choose 1 to 4 seats` | Pass | `Choose 1 to 4 seats` | Pass |
| T6 | invalid | empty name, 2 | Enter a name (2-20 letters or digits) | `Enter a name (2-20 letters or digits)` | Pass | `Enter a name (2-20 letters or digits)` | Pass |
| T7 | repeated | " aruzhan ", 1 | This name already has a booking | `This name already has a booking` | Pass | `This name already has a booking` | Pass |
| T8 | error | Ali, 4 | Only 3 seats left | `Only 3 seats left` | Pass | `Only 3 seats left` | Pass |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | §5 test table (`T1`–`T8`) and `evidence/code-tests.png` |
| Customization | Full control over UI layout, styling, buttons (`Book seats`, `Reset list`), and validation logic in code | Limited to cell layout, text messages, and formula conditions (`IF`, `REGEXMATCH`, `SUMPRODUCT`) | `code-demo.png` UI vs. `booking.xlsx` sheet (`A1:H2`, `C2:D30`) |
| Maintainability | Modular code files with automated unit tests (`availability.test.ts`), easier to refactor and scale | Single long nested formula in column `C` and helper formula in column `D` dragged down to row `30`; editing past rows affects cumulative totals | `C2` formula in `lowcode-rules.png` and §4.3 restrictions |
| Security controls | Client-side validation and `localStorage` state; no server-side auth or access control | Sheet-level sharing permissions (`Share` settings) and cell/formula visibility; input cells `A:B` are directly editable | `booking.xlsx` share button and open `A:B` input columns |
| Portability / versioning | Plain text source files and test suites work cleanly with Git diffs, branches, and local runners | CSV export (`bookings.csv`) drops formulas; `.xlsx` and Google Sheets versions require spreadsheet tools and manual exports | `sis-06/lowcode/bookings.csv` and `.xlsx` export steps |
| Cost | Free local development stack and open-source/standard web tooling | Free Google account (`Google Sheets`), no paid add-ons or built-in AI credits used | §4.1 platform table (`free Google account`, `no` built-in AI) |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
