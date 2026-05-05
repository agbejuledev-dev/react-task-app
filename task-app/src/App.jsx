import { useEffect, useState } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 📦 LOAD TASKS
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const stored = localStorage.getItem("tasks");

        if (stored) {
          setTasks(JSON.parse(stored));
        } else {
          const res = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=8"
          );
          const data = await res.json();

          const formatted = data.map((task) => ({
            id: task.id,
            title: task.title,
            completed: task.completed,
            createdAt: new Date().toISOString(),
            dueTime: null,
          }));

          setTasks(formatted);
        }
      } catch (err) {
        setError("Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // 💾 SAVE
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ➕ ADD TASK (WITH TIME)
  const addTask = (title, dueTime) => {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      dueTime: dueTime || null,
      notified: false,
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  // 🔁 TOGGLE
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // 🗑 DELETE
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // 🔔 NOTIFICATIONS (SAFE VERSION)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();

      setTasks((prevTasks) =>
        prevTasks.map((task) => {
          if (task.dueTime && !task.notified) {
            const taskTime = new Date(task.dueTime).getTime();

            if (taskTime - now <= 5 * 60 * 1000 && taskTime > now) {
              alert(`Reminder: ${task.title} is coming up!`);
              return { ...task, notified: true };
            }
          }
          return task;
        })
      );
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // 📊 SPLIT
  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p className="subtitle">Organize your tasks with ease</p>

      <TaskInput addTask={addTask} />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <>
          <h3 className="section-title">
            Active Tasks ({activeTasks.length})
          </h3>
          <TaskList
            tasks={activeTasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />

          <h3 className="section-title">
            Completed Tasks ({completedTasks.length})
          </h3>
          <TaskList
            tasks={completedTasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />
        </>
      )}
    </div>
  );
}

export default App;