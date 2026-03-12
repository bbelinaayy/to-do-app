import { useState } from "react";

function TodoItem({todo,deleteTodo,updateTodo,toggleComplete}){

  const [edit,setEdit] = useState(false);
  const [text,setText] = useState(todo.text);

  const handleUpdate = ()=>{
    updateTodo(todo.id,text);
    setEdit(false);
  };

  return(

    <div className="todo-item">

      <div className="todo-left">

        <div
          className={`check-btn ${todo.completed ? "checked" : ""}`}
          onClick={()=>toggleComplete(todo.id)}
        >
          {todo.completed ? "✓" : ""}
        </div>

        {edit ? (
          <input
            value={text}
            onChange={(e)=>setText(e.target.value)}
          />
        ) : (
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span className={todo.completed ? "completed" : ""}>
              {todo.text}
            </span>
            {/* show creation date below the text */}
            <small className="todo-date">{todo.createdAt}</small>
          </div>
        )}

      </div>

      <div className="btn-group">

        {edit ? (

          <button
            className="save-btn"
            onClick={handleUpdate}
          >
            Kaydet
          </button>

        ) : (

          <button
            className="update-btn"
            onClick={()=>setEdit(true)}
          >
            Update
          </button>

        )}

        <button
          className="delete-btn"
          onClick={()=>deleteTodo(todo.id)}
        >
          Delete
        </button>

      </div>

    </div>

  );

}

export default TodoItem;