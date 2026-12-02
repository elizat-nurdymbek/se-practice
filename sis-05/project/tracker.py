import json
import os
import sys

DATA_FILE = "tasks.json"


def load_tasks():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE) as f:
        return json.load(f)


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
    tasks = load_tasks()
    command = sys.argv[1]
    if command == "add":
        task = add_task(tasks, sys.argv[2])
        save_tasks(tasks)
        print("Added task", task["id"])
    elif command == "done":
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


if __name__ == "__main__":
    main()