import express from 'express'
import { addingDatas, loginDatas  } from '../controller/authController.js'

const routes = express.Router()
//http://localhost:5000/api/auth/register
//http://localhost:5000/api/auth/login

routes.post('/register', addingDatas)
routes.post('/login', loginDatas)

export default routes