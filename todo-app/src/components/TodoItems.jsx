import React from "react";
import "../assets/todoitems.css";
function TodoItem({ todo, deleteTodo }) {
  return (
    <li className="todo-item">
      {todo.text}
      <button onClick={() => deleteTodo(todo.id)}>Delete Task</button>
    </li>
  );
}

export default TodoItem;
