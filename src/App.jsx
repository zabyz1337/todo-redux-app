import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="app">
      <div className="todo-container">
        <div className="todo-header">
          <h1>Todo List</h1>
        </div>

        <TodoForm />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
