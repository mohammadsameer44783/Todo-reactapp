import { useContext } from "react"
import ListItems from "./ListItems"
import TodoContext from "../Context/TodoContext"

const ListGroup = () => {

    const {todos} = useContext (TodoContext)

    return (
        <>
         <div className=" border border-gray-400">
      <ul>
       
     {
        todos.map(todo => {
            return ( 
                <ListItems key={todo.id} todo={todo} />
            )
        }  )
     }

      </ul>
    </div>
    </>
    )
}

export default ListGroup