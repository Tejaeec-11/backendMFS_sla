import express from 'express'
import { addDatas } from '../controller/controllers.js'

const userRoutes = express.Router()

userRoutes.post("/register",addDatas) //http://localhost:5000/api/users/register

export default userRoutes