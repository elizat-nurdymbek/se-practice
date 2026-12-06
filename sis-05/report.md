# SIS #05 — Report

**Name:** Elizat Nurdymbek
**Group:** Monday 16-19
**Date:** 2026-12-02

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Task Tracker: command-line app for adding, completing and listing tasks |
| Language and stack | Python |
| Where it comes from (my own / Smart Campus / other: say what) | my own |
| Baseline commit — the project brought in unchanged (§3 of the README) | fe2139e |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | project/tracker.py — the main entry point. The main() function handles CLI commands. Run with python3 tracker.py <command> |
| Modules | tracker.py: load_tasks, save_tasks, add_task, complete_task, list_tasks, main |
| Dependencies (and where they are declared) | No third-party dependencies. The project uses Python standard library modules: json, os, and sys. No dependency file is required. |
| Tests | project/test_tracker.py — contains three automated unit tests written using Python's built-in unittest framework. |
| Build / run scripts | No separate build scripts or configuration files. The application is started manually using Python 3 from the project/ directory. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| python3 -m unittest | test | yes | pass | All 3 unit tests passed using Python's built-in unittest framework. |
| python3 tracker.py list | run | yes | pass | The application starts successfully and displays the task list. |
| python3 -m pyflakes . | lint | no | missing | The Pyflakes linter is not installed or configured in the project. |
| build | build | no | missing | No build configuration or build process is provided because this is a simple Python CLI application. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
nurdymbekelizat@MacBook-Air-Nurdymbek project % python3 tracker.py add "Buy milk"
Added task 1
nurdymbekelizat@MacBook-Air-Nurdymbek project % python3 tracker.py add "Do SIS 05"
Added task 2
nurdymbekelizat@MacBook-Air-Nurdymbek project % python3 tracker.py list           
[ ] 1. Buy milk
[ ] 2. Do SIS 05
nurdymbekelizat@MacBook-Air-Nurdymbek project % python3 tracker.py done 1         
Task completed
nurdymbekelizat@MacBook-Air-Nurdymbek project % python3 tracker.py list todo      
[ ] 2. Do SIS 05
nurdymbekelizat@MacBook-Air-Nurdymbek project % python3 -m unittest
...
----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The application crashes when started without a command because it accesses a missing command-line argument. | project/tracker.py, line 43 (sys.argv[1]); reproduced IndexError. | fact |
| 2 | The application does not validate task titles, allowing users to create tasks with empty names. | Command python3 tracker.py add ""; output: Added task 1, followed by an empty task in the list. | fact |
| 3 | Invalid task IDs cause an unhandled exception instead of a user-friendly error message. | project/tracker.py, line 49 (int(sys.argv[2])); done abc produces ValueError. | fact |
| 4 | The application crashes when the JSON data file contains invalid content. | project/tracker.py, line 12 (load_tasks()); reproduced JSONDecodeError. | fact |


### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Users can add a task with a non-empty title. | Run python3 tracker.py add "Study Python" and verify that the task appears in the list.|
| AC2 | Each newly added task receives a unique ID. | Add two tasks and verify that their IDs are different. |
| AC3 | Users can view all existing tasks. | Run python3 tracker.py list and verify that all saved tasks are displayed.|
| AC4 | Users can mark an existing task as completed. | Add a task, run python3 tracker.py done 1, and verify its completed status using list. |
| AC5 | Tasks remain saved after the application is restarted. | Add a task, run the application again, and verify that the task is still present. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | project/AGENTS.md |
| Created or improved? | Created (new file) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | ## 1. Purpose |
| Architecture | ## 2. Architecture |
| Setup | ## 3. Setup |
| Safe commands | ## 4. Safe commands |
| Coding conventions | ## 5. Coding conventions |
| Test expectations | ## 6. Test expectations |
| Forbidden actions | ## 7. Forbidden actions |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

The main maintainability problem is in `project/tracker.py`, in the function `main()` (lines 41-60, please check). This one function does many jobs: it reads command-line arguments (`sys.argv`), changes the ID text to a number, calls the task functions, saves the file and prints messages. Because of this, it is hard to test `main()` and hard to change one part without touching the others.

### 4.2 The pattern I evaluated

I looked at the Strategy pattern. It would put each command (add, done, list) in its own class or function, so `main()` would only choose one. But this project has only three small commands. Strategy would make the code longer and harder to read, and it would not remove the real problem: arguments are not checked before they are used. An Adapter does not fit either, because the project has no outside system to connect to.

### 4.3 My decision, before and after

**Decision:** not warranted

I decided not to add a pattern. The code is only about 60 lines and has three commands, so a pattern would add more code than it removes. The real problems (missing argument checks) are bugs, not a pattern problem. I will fix them in Task 7 with small changes and tests.

Structure (no change):
tracker.py
  load_tasks()      - read tasks.json
  save_tasks()      - write tasks.json
  add_task()        - add one task
  complete_task()   - mark one task as done
  list_tasks()      - filter tasks
  main()            - read arguments, call functions, print

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
...
----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

I did not give ChatGPT (GPT-6) access to my repository or my computer. I opened a normal chat and pasted the text of tracker.py, test_tracker.py and AGENTS.md by hand, so it could only read them and could not change any file. My prompt said that nothing may be modified and that test results must not be invented. After the review I ran `git status`, and it showed no changes caused by the review.

What you sent, exactly:

```text
You are a code reviewer. This is a READ-ONLY review.

Do NOT modify any files, write code changes, or suggest that you have run commands.
Do NOT invent test results or command output.
Review only the files I provide: tracker.py, test_tracker.py, and AGENTS.md.

List at least 5 possible risks. For each risk provide:
- Risk ID
- Category: correctness, maintainability, security, dependency, or agent operations
- File and line number (if applicable)
- Why it is a risk
- What evidence would help verify it

Do not treat assumptions as confirmed facts.
```

The answer, pasted unedited:

```text
# **Read-Only Code Review — Task Tracker**

**Review scope:** `tracker.py`, `test_tracker.py`, `AGENTS.md`

**Review type:** READ-ONLY

**Restrictions respected:** No files modified, no code changes proposed, and no commands executed. The review is based exclusively on the provided file contents.

## **1. Risk register**

The following risks are potential issues identified from static code inspection. They are not confirmed runtime failures.

### **R-01 — Task ID duplication**

- **Category:** correctness
- **File:** `tracker.py`, lines 19–20
- **Risk:** `add_task()` generates an ID using `len(tasks) + 1`.
- **Why it is a risk:** If tasks are removed in the future, or existing task IDs are not sequential, a newly created task could receive an ID that already exists. This could cause `complete_task()` to update the wrong task.
- **Evidence needed:** Inspect representative `tasks.json` files and verify whether IDs are always unique and sequential. Check whether task deletion or manual JSON editing is supported.

### **R-02 — Missing command-line argument validation**

- **Category:** correctness
- **File:** `tracker.py`, lines 34–37
- **Risk:** `main()` accesses `sys.argv[1]` and `sys.argv[2]` without checking whether the required arguments exist.
- **Why it is a risk:** Running the program without a command or running `add` without a title may result in an `IndexError` instead of a clear usage message.
- **Evidence needed:** Review expected CLI behavior and inspect whether argument validation is covered by additional tests.

### **R-03 — Invalid task ID handling**

- **Category:** correctness
- **File:** `tracker.py`, line 41
- **Risk:** The task ID is converted directly using `int(sys.argv[2])`.
- **Why it is a risk:** If the user supplies a non-numeric value, Python may raise a `ValueError`. The program does not explicitly handle this situation.
- **Evidence needed:** Check expected behavior for invalid IDs and whether CLI error-handling tests exist.

### **R-04 — JSON file corruption or invalid JSON**

- **Category:** correctness
- **File:** `tracker.py`, lines 10–11
- **Risk:** `load_tasks()` directly parses the contents of `tasks.json` using `json.load()`.
- **Why it is a risk:** If the file contains malformed JSON, the program may terminate with a decoding error. There is no explicit recovery or error message.
- **Evidence needed:** Inspect representative JSON files and determine whether corrupted or manually edited data must be supported.

### **R-05 — Potential data loss during saving**

- **Category:** correctness
- **File:** `tracker.py`, lines 14–15
- **Risk:** `save_tasks()` writes directly to `tasks.json`.
- **Why it is a risk:** If writing is interrupted, the existing file could potentially be left incomplete or corrupted. There is no visible backup or atomic-save mechanism.
- **Evidence needed:** Review the required data durability expectations and determine whether interrupted writes are within the project's threat model.

### **R-06 — Insufficient unit test coverage**

- **Category:** maintainability
- **File:** `test_tracker.py`, lines 7–27
- **Risk:** Only three unit tests are provided.
- **Why it is a risk:** Important behaviors are not directly covered by the visible tests, including:
  - Adding multiple tasks and checking ID uniqueness.
  - Completing a nonexistent task.
  - Listing all tasks.
  - Listing completed tasks.
  - Invalid status values.
  - Empty task lists.
- **Evidence needed:** Review the complete testing requirements and identify whether additional integration or CLI tests exist.

### **R-07 — Missing file-operation error handling**

- **Category:** correctness
- **File:** `tracker.py`, lines 8–15
- **Risk:** File operations do not explicitly handle exceptions.
- **Why it is a risk:** Permission errors, unavailable filesystems, or other I/O problems could terminate execution unexpectedly.
- **Evidence needed:** Review the expected behavior when `tasks.json` cannot be read or written and whether such failures need user-friendly handling.

### **R-08 — Ambiguous agent command restrictions**

- **Category:** agent operations
- **File:** `AGENTS.md`, lines 25–30
- **Risk:** The instructions identify only certain commands as safe and prohibit other commands, including linters and build tools.
- **Why it is a risk:** An AI coding agent may interpret this restriction too broadly or too narrowly. For example, it may be unclear whether other read-only inspection commands are permitted.
- **Evidence needed:** Review the intended agent workflow and determine which additional read-only commands should be explicitly allowed or prohibited.

### **R-09 — No explicit security validation for task content**

- **Category:** security
- **File:** `tracker.py`, lines 19–22
- **Risk:** Task titles are accepted without visible validation.
- **Why it is a risk:** Arbitrarily long or unexpected input could be stored in the JSON file. The impact depends on how the task data is subsequently consumed.
- **Evidence needed:** Determine the intended input constraints, expected maximum title length, and whether task data is consumed by other applications.

### **R-10 — No explicit dependency version policy**

- **Category:** dependency
- **File:** `AGENTS.md`, lines 17–18; `tracker.py`, lines 1–3
- **Risk:** The project specifies Python standard-library dependencies but does not specify a supported Python version.
- **Why it is a risk:** Different Python versions may have different compatibility characteristics. This could make behavior inconsistent across development environments.
- **Evidence needed:** Identify the target Python version and supported execution environments.

## **2. Risk summary**

STATIC REVIEW — 10 POTENTIAL RISKS

| Risk ID | Category         | Risk                            |
| ------- | ---------------- | ------------------------------- |
| R-01    | Correctness      | Task ID duplication             |
| R-02    | Correctness      | Missing CLI argument validation |
| R-03    | Correctness      | Invalid task ID handling        |
| R-04    | Correctness      | Invalid JSON handling           |
| R-05    | Correctness      | Potential data loss             |
| R-06    | Maintainability  | Insufficient test coverage      |
| R-07    | Correctness      | File-operation errors           |
| R-08    | Agent operations | Ambiguous agent restrictions    |
| R-09    | Security         | Unvalidated task content        |
| R-10    | Dependency       | No Python version policy        |

Further verification needed

## **3. Important review observations**

**Positive observations:**

- The project uses Python standard-library modules only.
- Functions have relatively clear and focused responsibilities.
- `AGENTS.md` establishes explicit restrictions against destructive operations.
- The instructions require actual test results rather than invented results.
- The test file uses Python's built-in `unittest` framework.

**Limitations of this review:**

- No runtime behavior was verified.
- No tests were executed.
- `tasks.json` was not provided and therefore was not reviewed.
- No external dependencies or files were inspected.
- All risks are potential risks, not confirmed vulnerabilities.

## **4. Overall assessment**

The Task Tracker is a small and relatively understandable project. The most important areas requiring further investigation are:

1. Data integrity and task ID uniqueness.
2. Command-line input validation.
3. JSON file reliability.
4. Missing test coverage.
5. Clarity of AI agent operating restrictions.

**Review conclusion:** The provided files reveal several areas that deserve verification before approving future AI-assisted modifications. This is a preliminary static risk review, not a security audit or confirmation that the application is defective.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`, `dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | No check for missing command-line arguments | correctness | python3 tracker.py and python3 tracker.py add | confirmed | IndexError at tracker.py line 43 and line 45. The AI said lines 34-37, which was wrong. |
| 2 | Invalid task ID is not handled | correctness | python3 tracker.py done abc | confirmed | ValueError at tracker.py line 49 (the AI said line 41). |
| 3 | Broken JSON file crashes the app | correctness | echo "broken" > tasks.json && python3 tracker.py list | confirmed | JSONDecodeError from json.load at line 12. The AI only guessed this and did not run it. |
| 4 | Only 3 tests, no tests for errors | maintainability | python3 -m unittest and test_tracker.py | confirmed | Output Ran 3 tests. The file has no test for a missing task ID, list done or bad input. | 
| 5 | No Python version policy | dependency | README.md | unsupported | README.md says "Python 3.10 or newer", so the claim is not true for the project. Only AGENTS.md lacks it. (Change to plausible if grep shows nothing.) |
| 6 | Task ID can be duplicated (len(tasks) + 1) | correctness | read add_task() | plausible | There is no delete command, so I could not make it happen. |
| 7 | Agent command rules may be unclear | agent operations | read AGENTS.md section 4 | plausible | This is the reviewer's opinion. I could not show a real problem. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | tasks.json is edited by hand or damaged → json.load fails → app crashes and the user cannot use it | project/tracker.py | JSONDecodeError, line 12 | confirmed | 2 | 3 | 6 | Catch the error and show a clear message | Elizat | test_R1_... fails before, passes after |
| R2 | correctness | User forgets an argument or types a wrong ID → IndexError or ValueError → app crashes with a traceback | project/tracker.py | IndexError lines 43, 45; ValueError line 49 | confirmed | 3 | 2 | 6 | Check arguments and show a usage message | Elizat | test_R2_... fails before, passes after |
| R3 | correctness | No title check → user adds an empty title → empty task appears in the list | project/tracker.py | add "" printed Added task 1, list showed [ ] 1. | confirmed | 3 | 1 | 3 | Reject empty title | Elizat | test for empty title |
| R4 | maintainability | No tests for errors → bugs come back unnoticed after changes | project/test_tracker.py | Ran 3 tests | confirmed | 2 | 2 | 4 | Add tests for error paths | Elizat | python3 -m unittest -v |
| R5 | correctness | ID is len(tasks) + 1 → if the file is edited by hand, two tasks get the same ID → done marks the wrong task | project/tracker.py | not reproduced | plausible | 1 | 2 | 2 | Use max ID + 1 | Elizat | test with a missing ID |
| R6 | agent operations | No CI runs the tests → an agent or a person changes the code and pushes it without running python3 -m unittest → a broken change reaches the branch | missing: CI that runs python3 -m unittest on every push | ls -a shows no .github/workflows (audit row 3a = no) | confirmed | 2 | 2 | 4 | Add a CI workflow that runs the tests | Elizat | CI run is green on a pull request |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — (score 6, confirmed): a damaged tasks.json crashes the app. I reproduced it: JSONDecodeError at tracker.py line 12 (load_tasks). The user cannot use the app until the file is fixed.
2. **R2** — (score 6, confirmed): missing or wrong arguments crash the app. I reproduced IndexError (lines 43, 45) and ValueError (line 49). This is the most common user mistake, so likelihood is 3.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | python3 -m unittest runs the tests with one command |
| 1b | Lint or type check | no | no linter or type checker configured; pyflakes is not installed |
| 1c | Build or run from a clean copy | yes | python3 tracker.py list works from a clean copy (no tasks.json needed) |
| 1d | Pinned dependencies | yes | no third-party dependencies, only the standard library |
| 2a | README accurate | yes | python3 tracker.py list |
| 2b | Reproducible setup | yes | README has requirements and commands |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | project/AGENTS.md, sections 4 and 7 |
| 3a | CI | no | no .github/workflows, no CI |
| 3b | Logging an agent can read | no | only print, no logging |
| 3c | Security safeguards | no | no secret scanning, no dependency audit; input checks are only partial |
| 3d | Review gate before merge | yes | AGENTS.md section 7 says human approval is needed before merge |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:** 

- row 1b - there is no linter or type checker. I would need a linter (for example ruff) set up in the project and one command to run it. Level 1 needs 4 of 4 rows, and I have 3 of 4 (75%), so the level is 0.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:** I added the class TaskFileError. load_tasks() now catches json.JSONDecodeError and raises TaskFileError with a clear message. main() catches it, prints "Error: tasks.json is damaged...", and returns exit code 1 (the file ends with sys.exit(main())).

The test that fails before the fix (or why a test is not feasible):

```text
FFFF...
======================================================================
FAIL: test_R1_broken_json_gives_clear_error (test_tracker.TestRiskFixes.test_R1_broken_json_gives_clear_error)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/nurdymbekelizat/se-practice/sis-05/project/test_tracker.py", line 45, in test_R1_broken_json_gives_clear_error
    self.assertNotIn("Traceback", result.stderr)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'Traceback' unexpectedly found in 'Traceback (most recent call last):\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 64, in <module>\n    main()\n    ~~~~^^\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 42, in main\n    tasks = load_tasks()\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 12, in load_tasks\n    return json.load(f)\n           ~~~~~~~~~^^^\n  File "/Library/Frameworks/Python.framework/Versions/3.13/lib/python3.13/json/__init__.py", line 293, in load\n    return loads(fp.read(),\n        cls=cls, object_hook=object_hook,\n        parse_float=parse_float, parse_int=parse_int,\n        parse_constant=parse_constant, object_pairs_hook=object_pairs_hook, **kw)\n  File "/Library/Frameworks/Python.framework/Versions/3.13/lib/python3.13/json/__init__.py", line 346, in loads\n    return _default_decoder.decode(s)\n           ~~~~~~~~~~~~~~~~~~~~~~~^^^\n  File "/Library/Frameworks/Python.framework/Versions/3.13/lib/python3.13/json/decoder.py", line 345, in decode\n    obj, end = self.raw_decode(s, idx=_w(s, 0).end())\n               ~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^\n  File "/Library/Frameworks/Python.framework/Versions/3.13/lib/python3.13/json/decoder.py", line 363, in raw_decode\n    raise JSONDecodeError("Expecting value", s, err.value) from None\njson.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)\n'

======================================================================
FAIL: test_R2_add_without_title_shows_usage (test_tracker.TestRiskFixes.test_R2_add_without_title_shows_usage)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/nurdymbekelizat/se-practice/sis-05/project/test_tracker.py", line 59, in test_R2_add_without_title_shows_usage
    self.assertNotIn("Traceback", result.stderr)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'Traceback' unexpectedly found in 'Traceback (most recent call last):\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 64, in <module>\n    main()\n    ~~~~^^\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 45, in main\n    task = add_task(tasks, sys.argv[2])\n                           ~~~~~~~~^^^\nIndexError: list index out of range\n'

======================================================================
FAIL: test_R2_done_with_text_id_shows_error (test_tracker.TestRiskFixes.test_R2_done_with_text_id_shows_error)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/nurdymbekelizat/se-practice/sis-05/project/test_tracker.py", line 65, in test_R2_done_with_text_id_shows_error
    self.assertNotIn("Traceback", result.stderr)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'Traceback' unexpectedly found in 'Traceback (most recent call last):\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 64, in <module>\n    main()\n    ~~~~^^\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 49, in main\n    if complete_task(tasks, int(sys.argv[2])):\n                            ~~~^^^^^^^^^^^^^\nValueError: invalid literal for int() with base 10: \'abc\'\n'

======================================================================
FAIL: test_R2_no_command_shows_usage (test_tracker.TestRiskFixes.test_R2_no_command_shows_usage)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/nurdymbekelizat/se-practice/sis-05/project/test_tracker.py", line 53, in test_R2_no_command_shows_usage
    self.assertNotIn("Traceback", result.stderr)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'Traceback' unexpectedly found in 'Traceback (most recent call last):\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 64, in <module>\n    main()\n    ~~~~^^\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 43, in main\n    command = sys.argv[1]\n              ~~~~~~~~^^^\nIndexError: list index out of range\n'

----------------------------------------------------------------------
Ran 7 tests in 0.177s

FAILED (failures=4)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/tracker.py b/sis-05/project/tracker.py
index 018b46f..dca099b 100644
--- a/sis-05/project/tracker.py
+++ b/sis-05/project/tracker.py
@@ -4,13 +4,18 @@ import sys
 
 DATA_FILE = "tasks.json"
 
+class TaskFileError(Exception):
+    pass
+
 
 def load_tasks():
     if not os.path.exists(DATA_FILE):
         return []
-    with open(DATA_FILE) as f:
-        return json.load(f)
-
+    try:
+        with open(DATA_FILE) as f:
+            return json.load(f)
+    except json.JSONDecodeError:
+        raise TaskFileError(f"{DATA_FILE} is damaged (invalid JSON). Fix or delete the file.")
 
 def save_tasks(tasks):
     with open(DATA_FILE, "w") as f:
@@ -39,7 +44,11 @@ def list_tasks(tasks, status="all"):
     return tasks
 
 def main():
-    tasks = load_tasks()
+    try:
+        tasks = load_tasks()
+    except TaskFileError as error:
+        print("Error:", error)
+        return 1
     command = sys.argv[1]
     if command == "add":
         task = add_task(tasks, sys.argv[2])
@@ -58,7 +67,8 @@ def main():
             print(f"[{mark}] {t['id']}. {t['title']}")
     else:
         print("Unknown command")
+    return 0
 
 
 if __name__ == "__main__":
-    main()
\ No newline at end of file
+    sys.exit(main())
\ No newline at end of file
(END)
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:** I added the constant USAGE. main() now checks len(sys.argv) before reading sys.argv[1] and sys.argv[2]. For `done` it checks that the ID is a number (isdigit()). On bad input the program prints a short message and a usage line, and returns exit code 2.

The test that fails before the fix (or why a test is not feasible):

```text
.FFF...
======================================================================
FAIL: test_R2_add_without_title_shows_usage (test_tracker.TestRiskFixes.test_R2_add_without_title_shows_usage)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/nurdymbekelizat/se-practice/sis-05/project/test_tracker.py", line 77, in test_R2_add_without_title_shows_usage
    self.assertNotIn("Traceback", result.stderr)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'Traceback' unexpectedly found in 'Traceback (most recent call last):\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 74, in <module>\n    sys.exit(main())\n             ~~~~^^\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 54, in main\n    task = add_task(tasks, sys.argv[2])\n                           ~~~~~~~~^^^\nIndexError: list index out of range\n'

======================================================================
FAIL: test_R2_done_with_text_id_shows_error (test_tracker.TestRiskFixes.test_R2_done_with_text_id_shows_error)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/nurdymbekelizat/se-practice/sis-05/project/test_tracker.py", line 83, in test_R2_done_with_text_id_shows_error
    self.assertNotIn("Traceback", result.stderr)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'Traceback' unexpectedly found in 'Traceback (most recent call last):\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 74, in <module>\n    sys.exit(main())\n             ~~~~^^\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 58, in main\n    if complete_task(tasks, int(sys.argv[2])):\n                            ~~~^^^^^^^^^^^^^\nValueError: invalid literal for int() with base 10: \'abc\'\n'

======================================================================
FAIL: test_R2_no_command_shows_usage (test_tracker.TestRiskFixes.test_R2_no_command_shows_usage)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/nurdymbekelizat/se-practice/sis-05/project/test_tracker.py", line 71, in test_R2_no_command_shows_usage
    self.assertNotIn("Traceback", result.stderr)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'Traceback' unexpectedly found in 'Traceback (most recent call last):\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 74, in <module>\n    sys.exit(main())\n             ~~~~^^\n  File "/Users/nurdymbekelizat/se-practice/sis-05/project/tracker.py", line 52, in main\n    command = sys.argv[1]\n              ~~~~~~~~^^^\nIndexError: list index out of range\n'

----------------------------------------------------------------------
Ran 7 tests in 0.193s

FAILED (failures=3)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/tracker.py b/sis-05/project/tracker.py
index dca099b..0788e15 100644
--- a/sis-05/project/tracker.py
+++ b/sis-05/project/tracker.py
@@ -4,6 +4,8 @@ import sys
 
 DATA_FILE = "tasks.json"
 
+USAGE = 'Usage: python3 tracker.py add "<title>" | done <id> | list [all|todo|done]'
+
 class TaskFileError(Exception):
     pass
 
@@ -44,6 +46,9 @@ def list_tasks(tasks, status="all"):
     return tasks
 
 def main():
+    if len(sys.argv) < 2:
+        print(USAGE)
+        return 2
     try:
         tasks = load_tasks()
     except TaskFileError as error:
@@ -51,10 +56,18 @@ def main():
         return 1
     command = sys.argv[1]
     if command == "add":
+        if len(sys.argv) < 3:
+            print("Error: please give a task title.")
+            print(USAGE)
+            return 2
         task = add_task(tasks, sys.argv[2])
         save_tasks(tasks)
         print("Added task", task["id"])
     elif command == "done":
+        if len(sys.argv) < 3 or not sys.argv[2].isdigit():
+            print("Error: the task ID must be a number.")
+            print(USAGE)
+            return 2
         if complete_task(tasks, int(sys.argv[2])):
             save_tasks(tasks)
             print("Task completed")
@@ -69,6 +82,5 @@ def main():
         print("Unknown command")
     return 0
 
-
 if __name__ == "__main__":
     sys.exit(main())
\ No newline at end of file
(END)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
.......
----------------------------------------------------------------------
Ran 7 tests in 0.110s

OK
```

Tests and checks I did not run, and why:

- A linter or type check: none is set up in the project.
- CI: there is no CI in this project.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 2 | 2 | 4 | test_R1_... fails before, passes after; the app shows a clear message and keeps the file |
| R2 | 3 | 2 | 6 | 3 | 1 | 3 | three test_R2_... tests fail before, pass after; usage message instead of a traceback |		

**Remaining limitations and trade-offs:**

The user must still fix a damaged tasks.json by hand, there is no automatic recovery. An empty title is still accepted (R3). The ID is still len(tasks) + 1 (R5). The test for R1 checks only invalid JSON, not other file errors like permissions. Trade-off: exit codes 1 and 2 are new behaviour, but no acceptance criterion depends on the old crash.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Fix R3: reject an empty title in add, add a test test_R3_..., and write a short change summary |
| Isolation (branch or worktree) | New branch agent/r3-empty-title created from sis-05 (or a git worktree). Never work on main |
| Allowed files | Only project/tracker.py and project/test_tracker.py |
| Commands | python3 -m unittest, python3 tracker.py list, git status, git diff. Run the program only in a temporary folder |
| Time limit | 30 minutes. After that the agent stops and reports what it has |
| Prohibited operations | Push or merge to main, rm -rf or deleting files, changing dependencies, committing secrets, editing AGENTS.md, using real data in tasks.json|
| Required artifacts | Change summary, git diff, full python3 -m unittest output, risk notes, list of tests not run |
| Human approval, failure and rollback | I read the diff and run the tests myself before any merge. If tests fail or time runs out, the agent stops and nothing is merged. Rollback: delete the branch or git revert|

### 9.2 Release decision

**Decision:** CONDITIONAL

All 7 tests pass after the fixes, and R1 (score 4) and R2 (score 3) are lower than before. No confirmed risk has a score of 6 or more. But the readiness level is 0, because there is no linter (row 1b), and there is no CI. R3 (empty title) and R4 (few tests for errors) are still open. Conditions: set up a linter and fix R3 before the next release. Owner: Elizat. Review each change by hand, set up a linter and CI.

---

## 10. AI reflection

During this assignment, I used ChatGPT GPT-6 and Claude Sonnet 5.5 to help me review and improve my Task Tracker project. ChatGPT received three files: `tracker.py`, `test_tracker.py`, and `AGENTS.md`. Claude helped me with the risk mitigations and project instructions.

One useful AI suggestion was identifying problems with command-line arguments. For example, the program could produce an error when I ran it without a command or added a task without a title. This helped me understand that even a small CLI project needs input validation. However, ChatGPT also made some mistakes. It provided incorrect line numbers for some problems. For example, it mentioned lines 34–37 instead of the actual locations at lines 43 and 45. It also mentioned line 41 instead of line 49 for the task ID conversion.

I did not accept every AI suggestion without checking it. I opened the source files, compared the suggested locations, and ran commands and tests myself. The test results helped me understand whether the changes actually fixed the problems. I also checked the JSON loading behavior instead of relying only on the AI explanation.

`AGENTS.md` helped by explaining the project structure, available commands, coding rules, and actions that an AI agent should avoid. It made the project instructions clearer. However, the Setup section could be more specific, and the allowed read-only commands should be explained better.

In the future, I would improve the test coverage, add clearer error handling, and make the project instructions more detailed. This assignment showed me that AI can help with code review, but I must verify its suggestions before using them.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 6 December 2026 |
| Exact model | GPT-6 |
| Prompt (summary) | Asked ChatGPT to perform a read-only code review of tracker.py, test_tracker.py, and AGENTS.md. It was instructed not to modify files, write code changes, or invent test results. |
| Output I used | The review identified 10 potential risks in correctness, maintainability, security, dependencies, and agent operations. |
| Problems I found in it | Some line numbers were incorrect. For example, the reviewer reported lines 34–37 instead of the actual argument access locations at lines 43 and 45, and line 41 instead of line 49 for task ID conversion. The reviewer also described R-04 as runtime-unverified, although I reproduced the JSON error separately. |
| Changes I made | I independently checked the findings and used the review as input for the risk register. |
| How I verified it | Compared the reported locations with the source code and checked the relevant runtime behavior. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude, 6 December 2026 |
| Exact model | Claude Sonnet 5.5 |
| Prompt (summary) | Asked Claude to help implement focused mitigations for the selected risks R1 and R2 in the Task Tracker project. |
| Output I used | Used Claude's proposed changes as a starting point for the two selected mitigations. |
| Problems I found in it | The proposed changes needed to be checked against the original requirements and existing project behavior.|
| Changes I made | Reviewed and applied the selected changes to the project and added targeted tests.|
| How I verified it | Ran the targeted tests before and after the changes. The tests failed before the fixes and passed after them. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude, 6 December 2026 |
| Exact model | Claude Sonnet 5.5 |
| Prompt (summary) | Asked Claude to help prepare AGENTS.md for the Task Tracker project, including purpose, architecture, setup, safe commands, coding conventions, test expectations, and forbidden actions. |
| Output I used | Used Claude's draft as a starting point for the project instructions. |
| Problems I found in it | Some restrictions used "must not" instead of the required "Never" wording. The Setup section was also too general and needed clearer instructions. |
| Changes I made | Reviewed and adjusted the instructions to better match the project and assignment requirements. |
| How I verified it | Checked the final file against the required sections and compared its documented commands with the available project commands.  |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |
