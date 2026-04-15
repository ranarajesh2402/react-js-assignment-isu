import Dashboard from "./Dashboard";
import Counter from "./Counter";
import SearchBar from "./SearchBar";
import SecretMessage from "./SecretMessage";
import TodoList from "./TodoList";
import FocusForm from "./FocusForm";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h3>React Day 2 Assignment Requirements</h3>
      <Dashboard />
      <br />
      <Counter />
      <br />
      <SearchBar />
      <br />
      <SecretMessage />
      <br />
      <TodoList />
      <br />
      <FocusForm />
    </div>
  );
}

export default App;
