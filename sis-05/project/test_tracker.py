import unittest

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


if __name__ == "__main__":
    unittest.main()