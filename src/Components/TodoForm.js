import { useState } from "react";

function TodoForm({addTodo}){

  const [text,setText] = useState("");

  const handleSubmit = (e)=>{
    e.preventDefault();

    if(text.trim()==="") return;

    addTodo(text);

    setText("");
  };

  return(

    <form className="add-container" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Add item..."
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />

      <button>
        ADD
      </button>

    </form>

  );

}

export default TodoForm;