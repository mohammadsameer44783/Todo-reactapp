import { useContext, useEffect, useState } from "react"
import TodoContext from "../Context/TodoContext"
// import { use } from "react"

const Form  = () => {

    const [ text , setText] = useState ("")
    const{dispatch , edit } = useContext (TodoContext) 

    const handleSubmit = (e) =>{
 e.preventDefault () 

 !edit.isEdit ?
 dispatch({
    type: "ADD-TODO",
    payload : {id: crypto.randomUUID(), text}
 }) :
 dispatch({
    type:"UPDATE-TODO" ,
    payload: {id: edit.todo.id, text}
 })

 setText ("")

} 


useEffect(() => {
    setText(edit.todo.text)
} , [edit] )

    
    return ( 
         <form onSubmit={handleSubmit} className=" flex flex-col">
        <input onChange={(e) => setText(e.target.value)} value={text} className="border p-2" type="text" placeholder="Enter Anything ...." />
        <button className=" my-4 bg-black text-white text-xl font-bold p-2 hover:bg-gray-600 cursor-pointer"> SAVE</button>
      </form>
        
    )
}

export default Form