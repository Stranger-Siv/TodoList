import taskSchema from "../models/taskSchema.js";

export const createTodo = async(req, res) => {
    const {title, description, priority, dueDate } = req.body

    if(!title) return res.status(400).json({message: "Title is required"})

    const todo = await taskSchema.create({title, description, priority, dueDate})
    res.status(201).json(todo)
}

export const getTodos = async(req, res) => {
    const {search, completed, priority} = req.query

    const filter = {}

    if(search) filter.title = {regex: search, $options: 'i'}
    if(completed !== undefined) filter.completed = completed === "true"
    if(priority) filter.priority = priority

    const todos = await taskSchema.find(filter).sort({createdAt: -1})
    res.json(todos)
}