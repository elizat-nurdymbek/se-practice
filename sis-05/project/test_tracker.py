import unittest
import os
import subprocess
import sys
import tempfile

TRACKER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tracker.py")


def run_tracker(*args, cwd):
    return subprocess.run(
        [sys.executable, TRACKER, *args], cwd=cwd, capture_output=True, text=True
    )

from tracker import add_task, complete_task, list_tasks


class TestTracker(unittest.TestCase):
    def test_add_task(self):
        tasks = []
        add_task(tasks, "Buy milk")
        self.assertEqual(len(tasks), 1)
        self.assertFalse(tasks[0]["done"])

    def test_complete_task(self):
        tasks = []
        add_task(tasks, "Buy milk")
        self.assertTrue(complete_task(tasks, 1))
        self.assertTrue(tasks[0]["done"])

    def test_list_todo(self):
        tasks = []
        add_task(tasks, "A")
        add_task(tasks, "B")
        complete_task(tasks, 1)
        self.assertEqual([t["title"] for t in list_tasks(tasks, "todo")], ["B"])

class TestRiskFixes(unittest.TestCase):
    def test_R1_broken_json_gives_clear_error(self):
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, "tasks.json")
            with open(path, "w") as f:
                f.write("broken")
            result = run_tracker("list", cwd=d)
            self.assertNotIn("Traceback", result.stderr)
            self.assertIn("damaged", result.stdout)
            with open(path) as f:
                self.assertEqual(f.read(), "broken")  # file must not be overwritten

    def test_R2_no_command_shows_usage(self):
        with tempfile.TemporaryDirectory() as d:
            result = run_tracker(cwd=d)
            self.assertNotIn("Traceback", result.stderr)
            self.assertIn("Usage", result.stdout)

    def test_R2_add_without_title_shows_usage(self):
        with tempfile.TemporaryDirectory() as d:
            result = run_tracker("add", cwd=d)
            self.assertNotIn("Traceback", result.stderr)
            self.assertIn("Usage", result.stdout)

    def test_R2_done_with_text_id_shows_error(self):
        with tempfile.TemporaryDirectory() as d:
            result = run_tracker("done", "abc", cwd=d)
            self.assertNotIn("Traceback", result.stderr)
            self.assertIn("number", result.stdout)
            
    def test_R2_no_command_shows_usage(self):
        with tempfile.TemporaryDirectory() as d:
            result = run_tracker(cwd=d)
            self.assertNotIn("Traceback", result.stderr)
            self.assertIn("Usage", result.stdout)

    def test_R2_add_without_title_shows_usage(self):
        with tempfile.TemporaryDirectory() as d:
            result = run_tracker("add", cwd=d)
            self.assertNotIn("Traceback", result.stderr)
            self.assertIn("Usage", result.stdout)

    def test_R2_done_with_text_id_shows_error(self):
        with tempfile.TemporaryDirectory() as d:
            result = run_tracker("done", "abc", cwd=d)
            self.assertNotIn("Traceback", result.stderr)
            self.assertIn("number", result.stdout)

if __name__ == "__main__":
    unittest.main()