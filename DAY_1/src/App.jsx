import React, { useState } from 'react'

const App = () => {

  const [todo, setTodo] = useState([])
  const [task, setTask] = useState("")
  

  const addTask = () => {
    setTodo([...todo, task])
    setTask("")
  }

  const handleDelete = (id) => {
    setTodo(todo.filter((t) => t.id !== id))
  }


  return (
    <div className="flex mt-10 justify-center min-h-screen">
      <div className=''>
        <div className='text-2xl font-bold mb-5'>TODO APP</div>
        <div className='flex'>
          <input placeholder='Add Task' value={task} className='border-2 rounded-xl p-2 w-2xl' onChange={(e) => setTask(e.target.value)} />
          <button className='border-2 px-2 ml-2 rounded-xl cursor-pointer' onClick={addTask}>Add Task</button>
        </div>
        {
          todo.map((item, index) => {
            return (
              <div key={index} className="mt-2 flex text-xl">
                <div className='border-2 w-xl rounded-xl p-2'>{item}</div>
                <button className='border-2 px-2 ml-2 rounded-xl cursor-pointer'>Update</button>
                <button className='border-2 px-2 ml-2 rounded-xl cursor-pointer' onClick={() => handleDelete(item)}>Delete</button>
              </div>
            )
          })
        }

        <div>

        </div>
      </div>
    </div>

  )
}

export default App