import express from 'express'
import { addingDatas, loginDatas, mydatas} from '../controller/authController.js'
import { verifyToken } from '../middleware/authMiddleware.js'



// http://localhost:5000/api/auth/register
// http://localhost:5000/api/auth/login

// http://localhost:5000/api/auth/dashboard
const routes = express.Router()

routes.post('/register', addingDatas)
routes.post('/login', loginDatas)//  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9(headerinfo).eyJpZCI6IjZiMzJhOTAzYTAzYjZiNjVjODZjMzViZSIsInVzZXJuYW1lIjoic3Ztc2tsIiwiaWF0IjoxNzk4NDgyODMwLCJleHAiOjE3OTg2NTU2MzB9(paylow).QTbbA1aJ9K9d3EVdaSTSKtpKzlmWml1hP1xAhNkqJG4(sign"


routes.get('/dashboard',verifyToken, mydatas)


export default routes