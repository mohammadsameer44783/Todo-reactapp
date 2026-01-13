import { useContext } from "react"
import TodoContext from "../Context/TodoContext"

const ListItems = ({ todo }) => {

    const {dispatch} = useContext(TodoContext)

    return ( 
        <>
         <li className="relative p-5">
          <p className="text-gray-600 text-sm">#id {todo.id} </p>
          <h1 className="font-bold text-xl"> {todo.text} </h1>
          <div className="absolute right-3 bottom-3" >
            <button onClick={() => dispatch ({type: "EDIT-TODO", payload: todo} )} className=" bg-yellow-500 rounded-md p-1 mr-1 hover:bg-yellow-600 cursor-pointer">EDIT</button>
            <button  onClick={()=> dispatch({type: "REMOVE-TODO" , payload: todo.id})} className=" bg-red-500 p-1 rounded-md  hover:bg-red-600 cursor-pointer">DELETE</button>
            </div>
        </li>
        </>
    )
}

export default ListItems