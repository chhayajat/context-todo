import React, { useContext, useEffect, useState } from "react";
import TodoContext from "../context/TodoContext";

const Form = () => {

  const { addTodo, edit, updateTodo } = useContext(TodoContext)

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    !edit.isEdit ?
      addTodo({ id: crypto.randomUUID(), title, description }) :
      updateTodo({ id: edit.todo.id, title, description })


    setTitle("")
    setDescription("")

  }


  useEffect(() => {
    setTitle(edit.todo.title)
    setDescription(edit.todo.description)
  }, [edit])



  return (
    <div className="p-5">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="border w-full my-2 p-2 rounded-md"
          placeholder="Enter Title"
        />
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="border w-full my-2 p-2 rounded-md"
          placeholder="Enter Description"
        ></textarea>
        <button className="bg-teal-500 w-full py-2 rounded-md text-white font-bold hover:bg-teal-600 duration-200">
          Save
        </button>
      </form>
    </div>
  );
};

export default Form;
