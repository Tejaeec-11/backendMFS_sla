import cors from 'cors'
import express from 'express'
import dotenv from 'dotenv'
import addFile from './routes/addFile.js'

dotenv.config()

const app = express()

// Middleware  step2
app.use(cors())
app.use(express.json())

// Route mounting 
app.use("/api", addFile)

//step1
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`server running http://localhost:${PORT}`)
})
