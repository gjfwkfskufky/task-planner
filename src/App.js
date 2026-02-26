import React, { useState } from "react";
import TaskList from "./Tasklist";

function App() {

  // 1️⃣ STATES (Put INSIDE App function, at the top)
  const [taskName, setTaskName] = useState("");
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("Add a task to get started!");

  // 2️⃣ FUNCTION (Put INSIDE App function, below states)
  const handleAddTask = (e) => {
    e.preventDefault();

    if (taskName.trim() === "") return;

    setTasks([...tasks, taskName]);
    setMessage(`Task added: ${taskName}!`);
    setTaskName("");
  };

  // 3️⃣ RETURN (UI goes here)
  return (
    <div>
      <h1>Task Planner</h1>

      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Enter task name"
        />

        <button type="submit" className="btn btn-primary">
          Add Task
        </button>
      </form>

      {/* 4️⃣ Child Component */}
      <TaskList tasks={tasks} message={message} />

    </div>
  );
}

export default App;