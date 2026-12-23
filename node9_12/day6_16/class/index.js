import cors from 'cors'
import express from 'express'
import dotenv, { config } from 'dotenv'
import sturoutes from './routes/studentsRoutes.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/students",sturoutes)

const onePORT = process.env.PORT || 3000

app.listen(onePORT,()=>{
    console.log( `server running http://localhost:${onePORT}`);
    
})