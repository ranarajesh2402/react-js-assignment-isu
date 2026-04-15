import { useState } from "react";

const TodoList = () => {
  // initial array of tasks
  const [tasks, setTasks] = useState([
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build App" },
    { id: 3, task: "Master Hooks" },
    { id: 4, task: "Deploy Application" }
  ]);

  return (
    <div>
      <h2>5. Todo List</h2>
      <ul style={{ paddingLeft: '20px', listStylePosition: 'inside' }}>
        {tasks.map((todo) => (
          <li key={todo.id} style={{ margin: '0' }}>
            {todo.task}
            <button style={{ marginLeft: '10px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
