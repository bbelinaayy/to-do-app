import { useState } from "react";
import TodoForm from "../Components/TodoForm";
import TodoList from "../Components/TodoList";
import { createTodo } from "../Interfaces/Todo";

function Home(){

  const [todos,setTodos] = useState([]);

  const addTodo = (text)=>{
    const newTodo = createTodo(text);
    setTodos([...todos,newTodo]);
  };

  const deleteTodo = (id)=>{
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = (id,newText)=>{
    setTodos(
      todos.map(todo =>
        todo.id === id ? {...todo,text:newText} : todo
      )
    );
  };

  const toggleComplete = (id)=>{
    setTodos(
      todos.map(todo =>
        todo.id === id ? {...todo,completed:!todo.completed} : todo
      )
    );
  };

  return(

    <div>

      <div className="header">
        TO DO LIST
      </div>

      <div className="todo-container">

        {/* form placed directly below header inside the container */}
        <TodoForm addTodo={addTodo} />

        <div className="todo-title">
          TO DO
        </div>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          updateTodo={updateTodo}
          toggleComplete={toggleComplete}
        />

      </div>

    </div>

  );

}

export default Home;