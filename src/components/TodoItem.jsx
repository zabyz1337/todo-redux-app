import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../redux/todosSlice";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <div className="todo-item">
      <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
        {todo.text}
      </span>

      <div className="todo-actions">
        <button
          className="complete-btn"
          onClick={() => dispatch(toggleTodo(todo.id))}
        >
          {todo.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => dispatch(deleteTodo(todo.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
