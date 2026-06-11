#!/usr/bin/env python3
"""Simple CLI TODO application with persistent JSON storage."""

import json
import os
import sys
from datetime import datetime

STORAGE_FILE = os.path.join(os.path.dirname(__file__), "todos.json")


def load_todos():
    if not os.path.exists(STORAGE_FILE):
        return []
    with open(STORAGE_FILE) as f:
        return json.load(f)


def save_todos(todos):
    with open(STORAGE_FILE, "w") as f:
        json.dump(todos, f, indent=2)


def add(title):
    todos = load_todos()
    todo = {
        "id": (max((t["id"] for t in todos), default=0) + 1),
        "title": title,
        "done": False,
        "created_at": datetime.now().isoformat(timespec="seconds"),
    }
    todos.append(todo)
    save_todos(todos)
    print(f"Added #{todo['id']}: {title}")


def list_todos(show_all=False):
    todos = load_todos()
    if not todos:
        print("No todos yet. Use 'add <title>' to create one.")
        return
    visible = todos if show_all else [t for t in todos if not t["done"]]
    if not visible:
        print("All done! Use '--all' to show completed todos.")
        return
    for t in visible:
        status = "[x]" if t["done"] else "[ ]"
        print(f"  {status} #{t['id']}  {t['title']}")


def complete(todo_id):
    todos = load_todos()
    for t in todos:
        if t["id"] == todo_id:
            if t["done"]:
                print(f"#{todo_id} is already marked done.")
            else:
                t["done"] = True
                save_todos(todos)
                print(f"Completed #{todo_id}: {t['title']}")
            return
    print(f"No todo with id #{todo_id}.")


def delete(todo_id):
    todos = load_todos()
    before = len(todos)
    todos = [t for t in todos if t["id"] != todo_id]
    if len(todos) == before:
        print(f"No todo with id #{todo_id}.")
        return
    save_todos(todos)
    print(f"Deleted #{todo_id}.")


USAGE = """\
Usage:
  todo.py add <title>       Add a new todo
  todo.py list [--all]      List todos (pending only by default)
  todo.py done <id>         Mark a todo as complete
  todo.py delete <id>       Delete a todo
"""


def main(argv):
    if len(argv) < 2:
        print(USAGE)
        sys.exit(1)

    cmd = argv[1]

    if cmd == "add":
        if len(argv) < 3:
            print("Usage: todo.py add <title>")
            sys.exit(1)
        add(" ".join(argv[2:]))

    elif cmd == "list":
        list_todos(show_all="--all" in argv)

    elif cmd == "done":
        if len(argv) < 3 or not argv[2].isdigit():
            print("Usage: todo.py done <id>")
            sys.exit(1)
        complete(int(argv[2]))

    elif cmd == "delete":
        if len(argv) < 3 or not argv[2].isdigit():
            print("Usage: todo.py delete <id>")
            sys.exit(1)
        delete(int(argv[2]))

    else:
        print(f"Unknown command: {cmd}\n{USAGE}")
        sys.exit(1)


if __name__ == "__main__":
    main(sys.argv)
