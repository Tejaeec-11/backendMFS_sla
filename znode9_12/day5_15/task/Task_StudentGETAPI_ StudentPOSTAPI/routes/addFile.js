
import express from 'express'

import {getStudents, getStudentById, addStudent} from '../controllers/userController.js'

const routes = express.Router()

// TASK 1 - GET routes

routes.get("/students", getStudents)//GET all students // http://localhost:5000/api/students

routes.get("/students/:id", getStudentById)//GET student by ID //http://localhost:5000/api/students/2


// TASK 2 - POST route http://localhost:5000/api/students

routes.post("/students", addStudent)

export default routes
// In Thunder Client:
// 1. Select POST.
// 2. Select Body → JSON.
// 3. Enter:
// {
//     "name": "Kumar",
//     "age": 21,
//     "course": "MERN Stack"
// }