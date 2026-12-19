import cors from 'cors'
import express from 'express'
import dotenv from 'dotenv'
import connectdb from './config/db.js'
import userRoutes from './routes/userRoutes.js'

 
dotenv.config()
const app = express()
connectdb()

app.use(cors())
app.use(express.json())
app.use("/api/users",userRoutes)

const createPORT = process.env.PORT || 3000

app.listen(createPORT,()=>{
    console.log(`server created http://localhost:${createPORT}`);
    
})
// task1 thunder fendd to databased
//task2 forent react to database