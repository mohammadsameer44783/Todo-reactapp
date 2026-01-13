import { useState } from "react"
import Form from "./componants/Form"
import ListGroup from "./componants/ListGroup"
import Navbar from "./componants/Navbar"

const App = () => {

  
  return (
    <>
    <Navbar/>

    <div  className="border border-gray-400 p-5">

      <h1 className=" font-bold text-center text-xl "> REACT CONTEXT TODO APP </h1>
     <Form />
     <ListGroup/>
    </div>
    
    </>
  )


}

export default App 
