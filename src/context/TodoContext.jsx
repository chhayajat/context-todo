import { createContext, useState } from "react";

const TodoContext = createContext()

export const TodoProvider = ({ children }) => {

    const [todos, setTodos] = useState([{ id: 1, title: "My Title", description: "My Description" }])
    const [edit, setEdit] = useState({
        todo: {},
        isEdit: false
    })

    // Add Todo 
    const addTodo = (todo) => {
        setTodos([todo, ...todos])
    }

    // Remove Todo
    const removeTodo = (id) => {
        setTodos(todos.filter(item => item.id !== id))
    }

    // Edit Todo
    const editTodo = (todo) => {
        setEdit({
            todo: todo,
            isEdit: true
        })
    }

    // Update Todo
    const updateTodo = (updatedTodo) => {
        setTodos(todos.map(item => item.id === updatedTodo.id ? updatedTodo : item))
        setEdit({ todo: {}, isEdit: false })
    }



    return (
        <TodoContext.Provider value={{ todos, edit, addTodo, removeTodo, editTodo, updateTodo }}>
            {children}
        </TodoContext.Provider>
    )
}


export default TodoContext