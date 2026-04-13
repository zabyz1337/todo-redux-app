import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

function TodoList() {
  const todos = useSelector((state) => state.todos);

  return (
    <div className="todo-list-wrapper">
      {todos.length === 0 ? (
        <p className="empty-message">No tasks yet. Add your first todo.</p>
      ) : (
        <div className="todo-list">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
}

export default TodoList;
