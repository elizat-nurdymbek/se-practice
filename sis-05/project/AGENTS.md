# AGENTS.md

## 1. Purpose
This project is a simple command-line Task Tracker written in Python. Users can add tasks, mark them as done and list them. Tasks are saved in a local JSON file (`tasks.json`).
The goal is to keep the code simple, clear and easy to change.

## 2. Architecture
- `tracker.py` is the main file. It has `load_tasks()`, `save_tasks()`, `add_task()`, `complete_task()`, `list_tasks()` and `main()`. `main()` reads the command line and calls the other functions.
- `test_tracker.py` has unit tests (built-in `unittest`).
- `tasks.json` is created by the program. It is ignored by git.
The project uses only the Python standard library (`json`, `os`, `sys`).

## 3. Setup
1. Install Python 3.
2. Open a terminal in the `project/` folder.
3. No packages to install. Run the program:
   - `python3 tracker.py add "Buy milk"`
   - `python3 tracker.py done 1`
   - `python3 tracker.py list`
   - `python3 tracker.py list todo`
   - `python3 tracker.py list done`

## 4. Safe commands
Run from the `project/` folder:
- `python3 -m unittest` runs all tests. It does not change any data.
- `python3 tracker.py list` shows tasks. It does not change any data.
- `python3 tracker.py add "..."` and `python3 tracker.py done <id>` also work, but they change `tasks.json`. Use them only for testing.
Do not use any other command (for example a linter or a build tool) because they are not set up in this project.

## 5. Coding conventions
- Use clear names for functions and variables.
- Follow normal Python style (4 spaces, one function = one job).
- Use only the standard library.
- Do not change the project structure without a good reason.
- Keep the code simple and easy to read.

## 6. Test expectations
- Run `python3 -m unittest` after every code change. All tests must pass before the change is done.
- Check by hand that add, done and list still work.
- Do not say a feature is tested if no real test checks it.
- Write only real test results. Never invent output.

## 7. Forbidden actions
- Never commit passwords, API keys, tokens or other secrets.
- Never deploy the project to production.
- Never run destructive commands (for example `rm -rf`) or delete user data without clear human approval.
- Never change dependencies or add third-party packages without a human review.
- Do not change files outside `project/`.
- Human approval is needed before any merge.