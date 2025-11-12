import React from 'react';

export default function TaskItem({ task, toggleDone, deleteTask }) {
  return (
    <li className={`task ${task.done ? 'done' : ''}`}>
      <span onClick={toggleDone}>{task.text}</span>
      <button onClick={deleteTask}>✕</button>
    </li>
  );
}
