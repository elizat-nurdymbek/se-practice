# Week 13 — Lab report

**Name:** Elizat Nurdymbek
**Group:** Monday 16-19
**Date:** 2026-12-11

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
| Status (board column or open / closed) | cloded | closed |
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
| 943b5fd | Add message and rule order checks from review (#19) | #19 |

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
 ✓ src/duration-message.test.ts (3 tests) 2ms
 ✓ src/availability.test.ts (33 tests) 4ms
 ✓ src/explain.test.ts (16 tests) 56ms

 Test Files  4 passed (4)
      Tests  75 passed (75)
   Start at  19:33:12
   Duration  407ms (transform 140ms, setup 0ms, collect 218ms, tests 66ms, environment 0ms, prepare 266ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
evidence/before.png shows the old message for 11:30 and 121 minutes. 
evidence/after.png shows the new message. The reason code is too_long in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/elizat-nurdymbek/se-practice/pull/20 |
| base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for long requests |
| Issues linked | #18, #19 |

The description as it stands on GitHub, pasted:

```text
## Problem
The message for 121 minutes did not show the entered duration or say what to do. Issues: #18, #19.

## Changed files
- src/availability.ts: new message for too_long
- src/duration-message.test.ts: tests for 121 and 120 minutes

## Test evidence
npm test: 75 passed, 0 failed.
C1-C7: reason codes are the same before and after. Only the C3 message changed.

## Risks
The message has the number 120 as text. If the limit changes, the message must change too. validation.ts still has the old message, but the page does not show it.
<img width="815" height="816" alt="before" src="https://github.com/user-attachments/assets/64b2b535-e31e-4b60-92ce-feaac5faecbb" />
<img width="896" height="756" alt="after" src="https://github.com/user-attachments/assets/8fb2bc2d-732c-40b2-94ad-6344aaf3dd9c" />

```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Anzaraa |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | Instead of creating the result and then mutating it with failed.message = ..., could result() accept an optional message argument? Mutating the returned object is risky if result() ever returns a shared or frozen object, and it makes the code harder to follow. | Good idea. Now result() creates a new object every time, so changing the message is safe. I did not change it, because I want to keep this PR small. | no, to keep the PR small |
| 2 | The limit 120 is hardcoded in the message text. If the max duration changes (e.g. to 90), the validation and the message can get out of sync. Could we build the message from the same constant the validation uses, like MAX_DURATION_MINUTES? | I agree, this is a risk. I wrote it in the PR description. A constant like MAX_DURATION_MINUTES needs changes in the validation too, so I will leave it for a next task. | no, for a next task |
| 3 | This test checks reasonCode only. Should it also assert that result.message is undefined (or absent) for a valid 120-minute booking, so we know the too_long message doesn't leak into successful results? | The message is not undefined for a valid booking, it is the "available" message. I added a check for this exact text in commit 943b5fd | yes, 943b5fd |
| 4 | The tests cover 120 and 121, which is a good boundary check. Would it make sense to add a case for an invalid input that should fail earlier (e.g. SC1/SC2 from the comment in the source), to confirm that validation order is preserved and the too_long message only appears for too_long? | Good point. I added a test: a past time with 121 minutes still returns past_time. Commit 943b5fd. | yes, 943b5fd |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->
Approve: the change is small and correct, and my comments are non-blocking suggestions about the hardcoded limit and an extra test case.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/Anzaraa/se-practice/pull/21 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | The message says "or split the booking". Can a student really book 121 minutes as two bookings? Maybe the second part overlaps another booking. Is this advice always correct? | You're right: splitting is not always possible, the second part can overlap another booking (e.g. B2 14:00-15:00), so the advice could mislead. I removed it. The message is now "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less." C3 and C3b were updated; npm test: 68 passed. | yes, a9f1a2b |
| 2 | The test checks only 121. Did you try another value like 150, to be sure the message shows the entered number and not a fixed 121? | Good point: with only 121 a hard-coded "121 minutes" would also pass. I added test C3b: 11:30 + 150 min -> too_long, and the message starts with "150 minutes is too long". npm test: 68 passed. | yes, c185dc3 |
| 3 | toBe already checks the full message, so are the two toContain lines needed? | You're right: toBe already pins the whole sentence, so the two toContain lines could never fail on their own. I removed them in the latest commit. The test still checks too_long and the exact message, which names 121 and the 120 limit. npm test: 67 passed. | yes, eacdf03 |

**Decision:** approve

<!-- My justification, as I wrote it on the PR. Write below this line -->
Approve: my three comments are fixed, only the too_long message changed, and all 68 tests pass.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
week-13/evidence/fix.diff
As the performance reviewer, is there any low-severity finding in this diff? Give the file, line and evidence. If there is none, say so.
```

The answer, unedited:

```text
# **Pull Request Review — Week 13**

Read-only review

3 independent reviewers

Reviewed the supplied diff three times, focusing on security, performance, and test quality. No files were modified.

## **1. Security reviewer**

Focus: permissions, secrets, input validation, and unsafe input handling.

No high-severity findings

| File and line        | Severity | Finding                                                                         |
| -------------------- | -------- | ------------------------------------------------------------------------------- |
| `availability.ts:93` | Low      | User-provided `durationMinutes` is interpolated directly into an error message. |

**Evidence:**

```
failed.message = `${request.durationMinutes} minutes is too long: ...`;
```

The value comes from the request. Its validation happens before this branch, which reduces the risk. However, the implementation should rely on the validated numeric value when constructing user-facing messages.

No exposed secrets, permission changes, or authentication weaknesses were identified in the supplied diff.

## **2. Performance reviewer**

Focus: unnecessary work, efficiency, and possible regressions.

No actionable findings

Observations:

- The additional conditional executes only when validation fails.
- No loops, additional network requests, or expensive computations were introduced.
- The existing availability-checking flow remains unchanged after successful validation.
- Creating a result object and updating its message introduces negligible overhead.

No performance regression was identified.

## **3. Test reviewer**

Focus: missing test cases, boundary conditions, and assertion quality.

1 finding

| File and line                   | Severity | Finding                                          |
| ------------------------------- | -------- | ------------------------------------------------ |
| `duration-message.test.ts:5–19` | Low      | Test coverage is limited to two duration values. |

**Evidence:**

The tests currently cover:

- 121 minutes → `too_long`.
- 120 minutes → `available`.

Missing useful test cases:

1. A duration below 120 minutes.
2. A negative duration.
3. Zero duration.
4. Other validation failures should retain their original messages.
5. A substantially larger duration should still produce the expected validation result.

Additionally, the 120-minute test checks only `reasonCode`, not the complete result or message.

These cases would make the new behavior more reliable.

## **Final review summary**

# **2 findings**

# **0**

High

# **0**

Medium

# **2**

Low

| Reviewer    | Result        |
| ----------- | ------------- |
| Security    | 1 low finding |
| Performance | No findings   |
| Tests       | 1 low finding |

**Additional code-quality observation:** `availability.ts:88` has inconsistent indentation around the validation condition. This is a formatting issue, not a functional defect.

### **Recommendation**

No blocking findings identified

The change appears small and focused. I would recommend addressing the input-message concern and adding a few boundary and regression tests before merging.

**Review mode:** Read-only. No changes, commits, or file modifications performed.

### **Performance review — additional pass**

1 low-severity finding

| File and line                           | Severity | Finding                                         |
| --------------------------------------- | -------- | ----------------------------------------------- |
| `week-13/app/src/availability.ts:91–93` | Low      | Unnecessary intermediate variable and mutation. |

**Evidence:**

```
const failed = result(validation.reasonCode);

if (validation.reasonCode === 'too_long') {
  failed.message = `...`;
}

return failed;
```

The result object is created and then mutated to update its message. This could be simplified by constructing the result with the final message directly, avoiding the extra mutation.

**Impact:** Negligible runtime impact; primarily a minor code-efficiency and readability concern.

No other unnecessary computational work was identified.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | The duration from the user goes directly into the message. | src/availability.ts:92 | low | unsupported | The line exists, but I found no risk. validation.ts rejects values that are not positive whole numbers before this code. React shows the message as plain text. |
| performance | An extra variable is created and its message is changed after that. | src/availability.ts:89-92 | low | confirmed | I read these lines and saw the variable failed and the change of its message. The effect on speed is very small, so I did not change the code. |
| tests | Tests for values below 120, zero and negative values are missing. | src/duration-message.test.ts:5-19 | low | unsupported | availability.test.ts already tests 30, 0, -10 and 30.5 minutes. I checked it with grep. All 74 tests passed. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files: src/availability.ts, src/validation.ts, src/availability.test.ts, src/booking.test.ts, src/explain.test.ts, src/duration-message.test.ts, package.json
Test command: npm test
```

The answer, unedited:

````text
# Background Agent Task — 121-Minute Validation Test

## 1. Objective

Run a bounded 121-minute validation task on the existing booking and availability codebase.

Inspect the relevant implementation, identify validation-related issues, make focused corrections where justified, and verify the results using local tests.

The goal is to produce a reviewable change, not to complete unrestricted development.

## 2. Time Limit

- Maximum runtime: **121 minutes**.
- Start the timer when repository inspection begins.
- Stop all work when the time limit expires.
- Do not extend the task automatically.
- Report unfinished work and remaining risks honestly.

## 3. Git Isolation

- Create and work exclusively on a new feature branch.
- Do not work directly on `main`, `master`, or another shared branch.
- Preserve the existing working tree and unrelated changes.
- Do not rewrite existing commit history.
- Do not force-push.
- Do not merge the feature branch.

Suggested branch name:

`feature/121-minute-validation-test`

## 4. Permitted Repository Scope

Only inspect or make focused edits to these files:

- `src/availability.ts`
- `src/validation.ts`
- `src/availability.test.ts`
- `src/booking.test.ts`
- `src/explain.test.ts`
- `src/duration-message.test.ts`
- `package.json`

Do not modify other repository files.

Permitted activities:

1. Inspect the relevant source code and tests.
2. Identify validation defects and missing test coverage.
3. Make minimal, justified changes.
4. Add or update focused test cases.
5. Run local tests using the existing project setup.
6. Inspect the resulting Git diff.
7. Prepare a reviewable PR description.

## 5. Test Data Restrictions

Use fictional test data only.

- Do not use real customer information.
- Do not use real booking records.
- Do not access production databases.
- Do not use real API credentials or secrets.
- Do not introduce personal or sensitive information into test fixtures.
- Use synthetic dates, names, booking identifiers, and availability values.

## 6. Strict Permission Boundaries

The agent is authorized to perform only:

- Repository inspection.
- Focused edits within the seven authorized files.
- Local test execution.
- Local Git operations necessary for the isolated feature branch and diff.

The agent must NOT:

- Deploy or publish anything.
- Merge the feature branch.
- Push changes to a remote repository.
- Modify CI/CD configuration.
- Access production environments.
- Modify databases or external services.
- Install additional dependencies without explicit human approval.
- Modify unrelated application functionality.
- Delete unrelated files or user changes.
- Change security or permission boundaries.
- Commit secrets or credentials.

If a task requires an action outside these boundaries, stop and request human approval.

## 7. Validation Procedure

Run the following command:

`npm test`

Validation must include:

- Existing tests.
- New or updated validation tests.
- Availability behavior.
- Booking behavior.
- Explanation behavior.
- Duration-message behavior.

Check for:

- Incorrect acceptance of invalid input.
- Incorrect rejection of valid input.
- Missing boundary-condition tests.
- Unexpected behavior changes.
- Weak assertions.
- Unnecessary implementation complexity.

Do not weaken, delete, or skip existing tests merely to obtain a passing result.

If tests fail, report the exact failure and distinguish pre-existing failures from failures introduced by the changes where possible.

## 8. Completion Criteria

The task is complete only when:

- The work is isolated on the feature branch.
- All modifications are within the authorized scope.
- The final diff is available.
- `npm test` has been executed.
- Test results are reported accurately.
- Remaining issues and risks are documented.
- A reviewable PR description is prepared.

A passing test suite is not automatic proof that the implementation is correct.

## 9. Required Deliverables

Return the following:

### A. Change Summary
- Files inspected.
- Files modified.
- Problems identified.
- Corrections implemented.
- Any intentionally unresolved issues.

### B. Git Diff
Provide the complete reviewable diff.

Include the branch name and confirm that no merge or deployment occurred.

### C. Test Output
Provide:
- Exact command executed.
- Complete relevant test output.
- Pass/fail counts, if available.
- Any errors or warnings.
- Known limitations.

### D. Pull Request Description

Use this structure:

**Title:** Focused validation improvements — 121-minute test

**What I changed**
- Summarize the implementation changes.
- Explain the validation behavior affected.

**Tests**
- Command: `npm test`
- Results: actual execution results.

**Risks**
- Remaining edge cases.
- Potential regressions.
- Areas requiring manual verification.

**Scope and safety**
- Isolated feature branch.
- Fictional test data only.
- No production access.
- No deployment.
- No merge performed.

**Human review required**
- Review the complete diff.
- Verify test results.
- Approve explicitly before any merge.

## 10. Final Stop Condition

At the end of 121 minutes, stop execution and return all available deliverables.

**Human approval is mandatory before merging.**

The agent must not merge, deploy, publish, or independently expand the task scope under any circumstances.

The final output must clearly state one of:

- READY FOR HUMAN REVIEW
- INCOMPLETE — HUMAN REVIEW REQUIRED
- BLOCKED — HUMAN DECISION REQUIRED
````

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #19: add a regression test for the 121-minute message |
| Allowed files | week-13/app/src/duration-message.test.ts |
| Allowed commands | git status, git diff, git checkout -b, git add, git commit, git push (agent branch only), npm test |
| Runtime limit | 15 minutes |
| Sandbox | separate copy of the repository, branch agent/121-test, fictional data only, no secrets |
| Forbidden | secrets, production access, deployment, new dependencies, direct push or merge into main or week-13 |
| Must return | branch, diff, test logs, pull request |
| Human approval | my reviewer approves the PR before merge |
| Rollback | close the PR and delete the branch; after a merge, git revert -m 1 <merge commit> |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #18 and #19 are in the PR #20 description |
| Diff is focused; no secrets or unrelated changes | yes | fix.diff has only 2 files in app/ |
| Required tests pass and evidence is visible | yes | npm test: 75 passed |
| Reviewer questions are answered | yes | 4 comments answered on PR #20 |
| Human reviewer approves before merge | yes | Anzaraa approved PR #20 |

**Decision:** MERGED 

| | |
| --- | --- |
| Merge commit (if merged) | 5757898 |
| Blocker and next step (if NO MERGE) | none |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   5757898 (HEAD -> week-13, origin/week-13) Merge pull request #20 from elizat-nurdymbek/fix/duration-feedback
|\  
| * 943b5fd (origin/fix/duration-feedback, fix/duration-feedback) Add message and rule order checks from review (#19)
| * 0ea49e2 Add regression test for 121 minutes (#19)
| * 0d8163a Explain the 120-minute limit for long requests (#18)
* | c7b1152 week-13: add human review
* | 97b985a week-13: add AI review and agent task
* | ac7f511 week-13: add test evidence and diff
|/  
* 963afeb week-13: add issues and baseline evidence
* 5aaf93c week-13: baseline with README and .gitignore
* be6df04 (origin/main, origin/HEAD, main) setup: add repository information
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #18, #19 |
| Branch | fix/duration-feedback |
| Commit IDs | 0d8163a, 0ea49e2, 943b5fd |
| Pull request | #20 |
| Reviewer | Anzaraa |
| Test result | 75 passed, 0 failed |
| Final merge status | MERGED |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | The checker could not recognize all required setup information and GitHub usernames in the expected format. |
| L6 | The checker could not recognize the base and compare branch information in Section 6. | 
| L10 | The checker could not recognize the background-agent answer in Section 9.1, although the prompt and answer are included. | 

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
Anzaraa's comment 3 made me change my tests. She asked if the message for 120 minutes was still correct. I added a test to check that 120 minutes is available and shows the correct message. In comment 4, she also suggested checking validation order. I added a test in commit 943b5fd to check that a past time with 121 minutes returns `past_time`, not `too_long`. Without this review, I could miss a problem with validation order. The application could show the wrong error message to the user. I learned that code review helps find small problems before merging the code.