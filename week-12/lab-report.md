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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
| T4 | | | | | | |
| T5 | | | | | | |
| T6 | | | | | | |
| T7 | | | | | | |
| T8 | | | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
