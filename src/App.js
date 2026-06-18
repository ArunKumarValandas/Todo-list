import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>🚀 TaskFlow</h1>

        <div style={styles.inputBox}>
          <input
            type="text"
            placeholder="Add New Task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={styles.input}
          />

          <button onClick={addTask} style={styles.addBtn}>
            Add
          </button>
        </div>

        <div style={styles.stats}>
          <div style={styles.statCard}>
            <h3>Total</h3>
            <p>{tasks.length}</p>
          </div>

          <div style={styles.statCard}>
            <h3>Completed</h3>
            <p>{tasks.filter((t) => t.completed).length}</p>
          </div>

          <div style={styles.statCard}>
            <h3>Pending</h3>
            <p>{tasks.filter((t) => !t.completed).length}</p>
          </div>
        </div>

        {tasks.map((t) => (
          <div key={t.id} style={styles.task}>
            <span
              style={{
                textDecoration: t.completed
                  ? "line-through"
                  : "none",
              }}
            >
              {t.text}
            </span>

            <div>
              <button
                onClick={() => toggleTask(t.id)}
                style={styles.completeBtn}
              >
                ✓
              </button>

              <button
                onClick={() => deleteTask(t.id)}
                style={styles.deleteBtn}
              >
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#4f46e5,#7c3aed,#db2777)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "700px",
    background: "white",
    padding: "30px",
    borderRadius: "20px",
  },
  heading: {
    textAlign: "center",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "12px",
  },
  addBtn: {
    padding: "12px 20px",
    background: "#7c3aed",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },
  stats: {
    display: "flex",
    justifyContent: "space-between",
    margin: "20px 0",
  },
  statCard: {
    padding: "15px",
    background: "#f3f4f6",
    borderRadius: "10px",
    textAlign: "center",
    width: "30%",
  },
  task: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px",
    background: "#f9fafb",
    marginBottom: "10px",
    borderRadius: "10px",
  },
  completeBtn: {
    marginRight: "10px",
    background: "green",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
  },
};

export default App;