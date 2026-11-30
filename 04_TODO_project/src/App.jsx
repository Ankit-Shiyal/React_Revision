
import React, { useState } from 'react'
import AddTask from './components/AddTask';
import ListTodo from './components/ListTodo';

const App = () => {

  const initialTodos = [
    {
      id: 1,
      task: "running",
      description: "to day ia have run 5 km"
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

  return (
    <>
      <AddTask
        handelAdd={handelAdd}
        editVal={editVal}
      />

      <ListTodo
        todos={todos}
        handelDelete={handelDelete}
        handelEdit={handelEdit}
      />
    </>
  )
}

export default App;
