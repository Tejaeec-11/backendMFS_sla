import cors from 'cors'//library that allow diffrent orgini(to work react,html,monogdb)
import express from 'express'
import dotenv from 'dotenv'
import addFile from './routes/addFile.js'

dotenv.config()

const app = express() // Create express application

// Middleware
app.use(cors())//to activate work with api and  cors we used use .use allow middleware (),other library excute panna use
app.use(express.json())//cors add next express add this both handle https resquest

// Route mounting
app.use("/api/users",addFile)//this routemouting method app.use(path,filename),filename add in tocreate folder

        
const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
   console.log(`server running http://localhost:${PORT}`);
})

// Line-by-line explanation
// Code	Meaning
// import cors	Imports CORS library.
// import express	Imports Express library.
// import dotenv	Imports dotenv library.
// import addFile	Imports your user routes.
// dotenv.config()	Loads environment variables from .env.
// express()	Creates an Express application.
// app.use(cors())	Allows cross-origin requests.
// app.use(express.json())	Reads incoming JSON request bodies.
// "app.use(""/api/users"", addFile)"	Connects user routes to the main application.
// process.env.PORT	Gets the port from .env.
// app.listen()	Starts your server.
// Important: express.json() is what allows you to access the JSON data through req.body.