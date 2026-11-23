import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Todo = () => {

  const [todos, setTodos] = useState([])

  async function getTodos() {
    try {
      // get api call
      let resp = await axios.get('https://jsonplaceholder.typicode.com/todos')
      console.log(resp)
      setTodos(resp?.data)

      // let data= await fetch('https://jsonplaceholder.typicode.com/todos')
      // console.log(data)
      // let resp=await data.json()
      // console.log(resp)
      // setTodos(resp)


    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getTodos()

  }, [])


  return (
    <div>
      <h2>Render Todo List</h2>
      <ul>

        {
          todos.map((todo) => (
            <li key={todo?.id}> {todo?.id} {todo?.title} </li>
          ))
        }
      </ul>
    </div>

  )
}

export default Todo