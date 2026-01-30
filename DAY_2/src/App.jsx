import React, { useState } from 'react'

const App = () => {
  const [todo, setTodo] = useState([])
  const [task, setTask] = useState("")

  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState("")

  const addTask = () => {
    if(!task.trim()) return
    setTodo([...todo, task])
    setTask("")
  }

  const handleDelete = (index) => {
    setTodo(todo.filter((_, i) => i !== index))
  }

  const startEdit = (todo) =>{
    setEditId(todo.id)
    setEditText(todo.text)
  }

  return (
    <div className='flex justify-center items-center'>
      <div>
        <div className='text-3xl mt-5 mb-5 font-bold'>TODO APP</div>

        <div>
          <input
            value={task}
            placeholder='Add Todo'
            className='border-2 px-2 py-1 rounded-md mr-2 w-96'
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask} className='border-2 px-2 py-1 rounded-md cursor-pointer'>
            Add
          </button>
        </div>

        {todo.map((item, index) => (
          <div key={index} className='flex mt-2'>
            <div className='border-2 w-xl rounded-xl p-2'>{item}</div>
            <button
              className='border-2 px-2 ml-2 rounded-xl cursor-pointer'
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
            <button className='border-2 px-2 ml-2 rounded-xl cursor-pointer'>Update</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
