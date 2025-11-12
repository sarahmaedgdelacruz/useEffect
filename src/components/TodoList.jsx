import React, { useState } from 'react';
import { useEffect } from 'react';

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h2>📝 My To-Do List</h2>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;

// Ang useEffect ay ginagamit para magsave automatically o magload ng data sa Local Storage kapag nagbago ang laman ng app, kaya kahit i-refresh, hindi mawawala yung mga dating data.
