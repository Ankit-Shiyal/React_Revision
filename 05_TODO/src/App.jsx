

import React, { useState } from 'react'
import AddTask from './components/AddTask';
import ListTodo from './components/TaskList';

const App = () => {

  const initialTodos = [
    {
      id: 1,
      task: "running",
      description: "to day i have run 5 km"
    },
    {
      id: 2,
      task: "riding",
      description: "reding a book"
    },
  ]

  const [todos, setTodos] = useState(initialTodos);
  const [editVal, setEditVal] = useState(null);

  const handelAdd = (input) => {

    if (!input.task || !input.description) {
      alert("enter task and description");
      return;
    }

    if (editVal) {

      setTodos((prev) =>
        prev.map((t) =>
          t.id === editVal.id
            ? {
              ...t,
              task: input.task,
              description: input.description
            }
            : t
        )
      );

      setEditVal(null);

    } else {

      const newTodo = {
        id: Date.now(),
        task: input.task,
        description: input.description
      };

      setTodos((prev) => [...prev, newTodo]);
    }

  };

  const handelDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handelEdit = (id) => {
    const selectedTodo = todos.find((t) => t.id === id);
    setEditVal(selectedTodo);
  };

  return (<>
    <div className="container mt-4">
      <h1 className="text-center mb-4">TODO</h1>

      <AddTask handelAdd={handelAdd} editVal={editVal} />

      <div className="mt-4">
        <ListTodo
          todos={todos}
          handelDelete={handelDelete}
          handelEdit={handelEdit}
        />
      </div>
    </div>
  </>
  )
}

export default App;
