import React from "react";

function TaskList({ tasks, message }) {
  return (
    <div>
      <h2>Task List</h2>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

      <p>{message}</p>
    </div>
  );
}

export default TaskList;