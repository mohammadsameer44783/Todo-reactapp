import {createContext, useReducer} from "react";

const TodoContext = createContext()

export const TodoProvider = ({children}) => {

    const initialState = {
        theme: true ,
        todos: [{id: 1 , text: "i am todo"}] ,
        edit: { todo: {}, isEdit: false } 
    }

    const  TodoReducer = (state, action ) => {
     if(action.type === "REMOVE-TODO"){
        return {
            ...state,
            todos: state.todos.filter(todo=> todo.id !== action.payload)
        }
     }else if(action.type === "ADD-TODO") {
        return{
            ...state,
            todos: [action.payload , ...state.todos]
        }
     }else if(action.type === "EDIT-TODO") {
        return {
            ...state ,
            edit: {todo: action.payload, isEdit:true}
        }
     }else if (action.type === "UPDATE-TODO") {
        return {
            ...state,
            todos: state.todos.map(todo => todo.id === action.payload.id ? action.payload : todo), 
            edit : {todo: {}, isEdit:false}
        }
     }
    }

    const [ state , dispatch] = useReducer (TodoReducer , initialState)   

    // const removeTodo = (id) => {
    //  setTodos(todos.filter(todo => todo.id !== id))
    // }


    return (
        <TodoContext.Provider value={ {...state, dispatch}} >
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext 