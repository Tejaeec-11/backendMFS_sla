
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import studentRoutes from './routes/studentRoutes.js'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use("/students", studentRoutes)

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`)
})
// Test in Thunder Client
// Method	URL	Purpose
// GET	http://localhost:5000/students	All students
// POST	http://localhost:5000/students	Add student + post add  extra student by own
// GET	http://localhost:5000/students/1	Student by ID
// DELETE	http://localhost:5000/students/1	Delete student