import json
import os
import sys

DATA_FILE = "tasks.json"

USAGE = 'Usage: python3 tracker.py add "<title>" | done <id> | list [all|todo|done]'

class TaskFileError(Exception):
    pass


def load_tasks():
    if not os.path.exists(DATA_FILE):
        return []
    try:
        with open(DATA_FILE) as f:
            return json.load(f)
    except json.JSONDecodeError:
        raise TaskFileError(f"{DATA_FILE} is damaged (invalid JSON). Fix or delete the file.")

def save_tasks(tasks):
    with open(DATA_FILE, "w") as f:
        json.dump(tasks, f)


def add_task(tasks, title):
    task = {"id": len(tasks) + 1, "title": title, "done": False}
    tasks.append(task)
    return task


def complete_task(tasks, task_id):
    for task in tasks:
        if task["id"] == task_id:
            task["done"] = True
            return True
    return False


def list_tasks(tasks, status="all"):
    if status == "done":
        return [t for t in tasks if t["done"]]
    elif status == "todo":
        return [t for t in tasks if not t["done"]]
    return tasks

def main():
    if len(sys.argv) < 2:
        print(USAGE)
        return 2
    try:
        tasks = load_tasks()
    except TaskFileError as error:
        print("Error:", error)
        return 1
    command = sys.argv[1]
    if command == "add":
        if len(sys.argv) < 3:
            print("Error: please give a task title.")
            print(USAGE)
            return 2
        task = add_task(tasks, sys.argv[2])
        save_tasks(tasks)
        print("Added task", task["id"])
    elif command == "done":
        if len(sys.argv) < 3 or not sys.argv[2].isdigit():
            print("Error: the task ID must be a number.")
            print(USAGE)
            return 2
        if complete_task(tasks, int(sys.argv[2])):
            save_tasks(tasks)
            print("Task completed")
        else:
            print("Task not found")
    elif command == "list":
        status = sys.argv[2] if len(sys.argv) > 2 else "all"
        for t in list_tasks(tasks, status):
            mark = "x" if t["done"] else " "
            print(f"[{mark}] {t['id']}. {t['title']}")
    else:
        print("Unknown command")
    return 0

if __name__ == "__main__":
    sys.exit(main())