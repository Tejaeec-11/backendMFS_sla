import express from "express";
import cors from 'cors'
import dotenv from 'dotenv'
import connectDatabase from "./config/db.js";


dotenv.config()
connectDatabase()
 const app = express()

 app.use(cors())
 app.use(express.json())

 const createPORT = process.env.PORT || 3000

 app.listen(createPORT,()=>{
    console.log(`server created http://localhost:${createPORT}`);//This starts the server without waiting for MongoDB to connect.
    
 })


//  Code	Purpose
// import express	Imports Express
// import cors	Allows frontend and backend communication
// import dotenv	Reads environment variables from .env
// import connectDatabase	Imports database connection function
// dotenv.config()	Loads .env values
// connectDatabase()	Connects MongoDB
// express()	Creates Express application
// app.use(cors())	Enables CORS
// app.use(express.json())	Reads JSON data from request body
// process.env.PORT	Gets port from .env
// app.listen()	Starts the server