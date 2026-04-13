import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../redux/todosSlice";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <div>
      <span
        onClick={() => dispatch(toggleTodo(todo.id))}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
    </div>
  );
}

export default TodoItem;
