import TodoItem from "./TodoItem";

function TodoList({todos,deleteTodo,updateTodo,toggleComplete}){

  return(

    <div>

      {todos.map(todo =>(

        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          updateTodo={updateTodo}
          toggleComplete={toggleComplete}
        />

      ))}

    </div>

  );

}

export default TodoList;