# Week 13 — Lab report

**Name:** Elizat Nurdymbek
**Group:** Monday 16-19
**Date:** 2025-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 5aaf93c |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Test command | npm test |
| My GitHub username | elizat-nurdymbek |
| My reviewer's GitHub username (reviews my PR) | Anzaraa |
| The classmate whose PR I review (GitHub username) | Anzaraa |
| AI chat for Parts 7–8 (tool) | Claude |
| Its exact model (with its version, or `not displayed`) | Claude Sonnet 5.5 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | npm install |
| Test command in `app/README.md` | npm test |
| What `app/.gitignore` excludes | .env, node_modules/, dist/, coverage/ |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the repository root:

```text
week-13/app/.gitignore:1:.env   week-13/app/.env
week-13/app/.gitignore:2:node_modules/  week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /Users/nurdymbekelizat/se-practice/week-13/app

 ✓ src/booking.test.ts (23 tests) 6ms
 ✓ src/availability.test.ts (33 tests) 7ms
 ✓ src/explain.test.ts (16 tests) 61ms

 Test Files  3 passed (3)
      Tests  72 passed (72)
   Start at  00:43:16
   Duration  602ms (transform 144ms, setup 0ms, collect 223ms, tests 74ms, environment 0ms, prepare 173ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #18 | #19 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30 and 121 minutes the page shows "The maximum booking duration is 120 minutes." | No test checks the new 121-minute message. |
| Expected behaviour | The message says the limit (120), the entered duration (121) and what to do. The reason code is still too_long. | A test fails if the message or the reason code changes. |
| Acceptance criteria | - AC2 duration is > 0 and <= 120 minutes.<br>- AC6 invalid inputs show understandable feedback. | - C3: 121 minutes returns too_long and the message says the limit.<br>- C2: 120 minutes is still available. |
| Owner (assignee) | elizat-nurdymbek | elizat-nurdymbek |
| Labels | enhancement | test |
| Status (board column or open / closed) | open | open |
| Linked to | #19 | #18 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
The screenshot shows the issue list. Both issues are open, assigned to me and have labels.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 0d8163a | Explain the 120-minute limit for long requests (#18) | #18 |
| 0ea49e2 | Add regression test for 121 minutes (#19) | #19 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/availability.ts | new message for too_long | #18 |
| src/duration-message.test.ts | new tests for 121 and 120 minutes | #19 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | The maximum booking duration is 120 minutes |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message. **Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | start 11:30, duration 0, unblocked | `invalid_time` | `invalid_time`: Invalid input. Check the time and duration. The booking must end by 24:00. | `invalid_time`: Invalid input. Check the time and duration. The booking must end by 24:00. | PASS |
| C2 | start 11:30, duration 120, unblocked | `available` | `available`: Room A-101 is available for the selected time. | `available`: Room A-101 is available for the selected time. | PASS |
| C3 | start 11:30, duration 121, unblocked | `too_long` | `too_long`: The maximum booking duration is 120 minutes. | `too_long`: 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.| PASS |
| C4 | start 10:30, duration 60, unblocked | `overlap` | `overlap`: Room A-101 is already booked during part of this time. | `overlap`: Room A-101 is already booked during part of this time. | PASS |
| C5 | start 11:30, duration 60, blocked | `room_blocked` | `room_blocked`: Room A-101 is currently blocked and cannot be booked. | `room_blocked`: Room A-101 is currently blocked and cannot be booked. | PASS |
| C6 | start 13:00, duration 60, unblocked | `available` | `available`: Room A-101 is available for the selected time. | `available`: Room A-101 is available for the selected time. | PASS |
| C7 | check bookings list | `unchanged` | `unchanged`: only B1 10:00-11:00 and B2 14:00-15:00 | `unchanged`: only B1 10:00-11:00 and B2 14:00-15:00 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->
src/duration-message.test.ts, "C3: 121 minutes is too_long and says the limit"

The test command and its **real** output on the branch:

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /Users/nurdymbekelizat/se-practice/week-13/app

 ✓ src/booking.test.ts (23 tests) 3ms
 ✓ src/duration-message.test.ts (2 tests) 2ms
 ✓ src/availability.test.ts (33 tests) 6ms
 ✓ src/explain.test.ts (16 tests) 58ms

 Test Files  4 passed (4)
      Tests  74 passed (74)
   Start at  01:17:50
   Duration  395ms (transform 135ms, setup 0ms, collect 213ms, tests 69ms, environment 0ms, prepare 241ms)

```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
evidence/before.png shows the old message for 11:30 and 121 minutes. 
evidence/after.png shows the new message. The reason code is too_long in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | |
| Base ← compare | |
| Title | |
| Issues linked | |

The description as it stands on GitHub, pasted:

```text
(paste here)
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | |
| Allowed files | |
| Allowed commands | |
| Runtime limit | |
| Sandbox | |
| Forbidden | |
| Must return | |
| Human approval | |
| Rollback | |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | | |
| Diff is focused; no secrets or unrelated changes | | |
| Required tests pass and evidence is visible | | |
| Reviewer questions are answered | | |
| Human reviewer approves before merge | | |

**Decision:** MERGED / NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
(paste here)
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | |
| Branch | |
| Commit IDs | |
| Pull request | |
| Reviewer | |
| Test result | |
| Final merge status | |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
