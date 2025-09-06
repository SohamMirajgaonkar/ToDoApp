import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  useEffect(() => {
    fetch('http://localhost:5001/todos')
      .then(res => {
        console.log(res);
        return res.json();
      })
      .then(data => setTodos(data))
      .catch(err => console.error(err));
  }, []);

  const addTodo = () => {
    fetch('http://localhost:5001/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task })
    })
      .then(res => res.json())
      .then(newTodo => {
        setTodos([...todos, newTodo]);
        setTask('');
      });
  };

  const toggleTodo = id => {
    fetch(`http://localhost:5001/todos/${id}`,
     { method: 'PUT' })
      .then(() => {
        setTodos(
          todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          )
        );
      });
  };

  const deleteTodo = id => {
    fetch(`http://localhost:5001/todos/${id}`, { method: 'DELETE' }).then(() => {
      setTodos(todos.filter(todo => todo.id !== id));
    });
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      <div className="add-todo">
        <input
          type="text"
          value={task}
          onChange={e => setTask(e.target.value)}
          placeholder="Add a new task"
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <span onClick={() => toggleTodo(todo.id)}>{todo.task}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;