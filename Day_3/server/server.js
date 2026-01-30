import express from "express"
import dotenv from "dotenv"
import { connect } from "mongoose"
import connectDB from "./db.js"
import cors from "cors"
import taskRoutes from "./routes/taskRoutes.js"

dotenv.config()

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/todos", taskRoutes)


const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`Server running at PORT ${PORT}`)
})