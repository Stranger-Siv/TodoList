import { useEffect, useState } from "react"

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos")
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Welcome", completed: false },
      { id: 2, title: "Create Todo", completed: true }
    ]
  })

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const [text, setText] = useState("")
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState("")

  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")

  const filteredTodos = todos.filter(todo => {
    const matchesFilter =
      filter === "completed" ? todo.completed :
        filter === "pending" ? !todo.completed :
          true

    const matchesSearch = todo.title.toLowerCase().includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const addTodo = () => {
    if (text)
      setTodos(prev => [...prev, { id: Date.now(), title: text, completed: false }])
    setText("")
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
    )
  }

  const saveTodo = () => {
    setTodos(prev =>
      prev.map(todo => todo.id === editId ? { ...todo, title: editText } : todo)
    )
    setEditId(null)
    setEditText("")
  }

  const btnBase = "px-3 py-2 rounded-lg border text-sm font-medium transition cursor-pointer"
  const btn = `${btnBase} hover:bg-gray-100 active:scale-[0.98]`
  const btnDanger = `${btnBase} border-red-200 text-red-600 hover:bg-red-50`
  const btnPrimary = `${btnBase} border-blue-200 text-blue-700 hover:bg-blue-50`
  const btnSave = `${btnBase} border-green-200 text-green-700 hover:bg-green-50`

  const chipBase = "px-3 py-1.5 rounded-full text-sm border transition"
  const chip = (active) =>
    active
      ? "bg-black text-white border-black"
      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100"

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Todo</h2>
          <div className="text-xs text-gray-500">
            Total: <span className="font-semibold text-gray-700">{todos.length}</span>
          </div>
        </div>

        {/* Add Todo */}
        <div className="flex gap-2 mb-3">
          <input
            className="flex-1 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/10"
            placeholder="Add task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className={btnPrimary} onClick={addTodo}>
            Add
          </button>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-3">
          <button onClick={() => setFilter("all")} className={`${chipBase} ${chip(filter === "all")}`}>
            All
          </button>
          <button onClick={() => setFilter("completed")} className={`${chipBase} ${chip(filter === "completed")}`}>
            Completed
          </button>
          <button onClick={() => setFilter("pending")} className={`${chipBase} ${chip(filter === "pending")}`}>
            Pending
          </button>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            className="w-full border border-gray-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/10"
            placeholder="Search todo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* List */}
        <ul className="space-y-2">
          {filteredTodos.map(todo => (
            <li
              key={todo.id}
              className="border border-gray-200 rounded-2xl p-3 flex items-center justify-between gap-3 hover:shadow-sm transition"
            >
              <div className="flex items-center gap-3 flex-1">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 cursor-pointer"
                />

                {editId === todo.id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/10"
                  />
                ) : (
                  <div className="flex flex-col">
                    <span
                      className={
                        todo.completed
                          ? "line-through text-gray-400 font-medium"
                          : "text-gray-900 font-semibold"
                      }
                    >
                      {todo.title}
                    </span>
                    <span className="text-xs text-gray-400">
                      {todo.completed ? "Completed" : "Pending"}
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {editId === todo.id ? (
                  <button onClick={saveTodo} className={btnSave}>
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => { setEditId(todo.id); setEditText(todo.title) }}
                    className={btn}
                  >
                    Update
                  </button>
                )}

                <button onClick={() => deleteTodo(todo.id)} className={btnDanger}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Empty State */}
        {filteredTodos.length === 0 && (
          <div className="text-center text-gray-400 text-sm mt-6">
            No todos match your filter/search.
          </div>
        )}
      </div>
    </div>
  )
}
