import { useEffect, useState } from "react";
import "./App.css";
import Todo from "./Todo";

const API = "http://localhost:3000/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (text, dateTime) => {
    if (!text.trim()) return;
    try {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, completed: false, dateTime }),
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateTask = async (updatedTask) => {
    try {
      await fetch(`${API}/${updatedTask.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: updatedTask.text,
          completed: updatedTask.completed,
          dateTime: updatedTask.dateTime,
        }),
      });
      setEditTask(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      if (editTask && editTask.id === id) setEditTask(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = !task.completed;
    try {
      await fetch(`${API}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: task.text,
          completed: nextStatus,
          dateTime: task.dateTime,
        }),
      });
      if (editTask && editTask.id === task.id) {
        setEditTask({ ...task, completed: nextStatus });
      }
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    /* Matches your body-wrapper setup .container */
    <div className="container">
      <div>

        {/* Matches your .todo-header styles from your notes */}
        <div className="todo-header">
          <h2>Todo List</h2>
          <p>Stay organized and get things done ✨</p>
        </div>

        <Todo
          tasks={tasks}
          editTask={editTask}
          onAdd={handleAddTask}
          onEdit={editTask ? handleUpdateTask : (task) => setEditTask(task)}
          onDelete={handleDeleteTask}
          onComplete={handleToggleComplete}
        />

      </div>
    </div>
  );
}