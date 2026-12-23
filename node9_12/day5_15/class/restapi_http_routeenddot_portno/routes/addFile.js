import express from 'express' // Imports Express so we can create routes.
import { getDatas, resgiterProcess } from '../controllers/userController.js' // You are importing two functions:,resgiterProcess – handles registration.,getDatas – retrieves registered users.,These functions are exported from your controller file.

const routes =express.Router()// Creates a separate router to manage user-related APIs.

// Register user
routes.post("/register",resgiterProcess)//1
//http://localhost:5000/api/users/register //1 o/p
// {
//   "name": "Teja", "age":20,"email":"react@gmail.com", "mobile":"876756453"}
//response - {msg:"Successfully added in the array",myarr:arr}

// Get all users
routes.get("/getdata",getDatas)//2 o/p
//http://localhost:5000/api/users/getdata //2
export default routes // Exports the router so index.js can import it


//Line-by-line explanation
// 3. Main difference

// POST
// Send data to the backend
// Example: Register a new user.
// routes.post("/register", registerProcess);

// GET
// Get data from the backend
// Example: Display all registered users.
// routes.get("/getdata", getDatas);


// 4. POST route
// routes.post("/register", resgiterProcess)
// When someone sends a POST request to /register, Express executes resgiterProcess.

// 5. GET route
// routes.get("/getdata", getDatas)
// When someone sends a GET request to /getdata, Express executes getDatas.

// How the URL is created ,
// In index.js:
// app.use("/api/users", addFile),
// In addFile.js:
// routes.post("/register", resgiterProcess),
// Both paths combine:

// FINAL POST API URL
// /api/users/register
// http://localhost:3000/api/users/register

// FINAL GET API URL
// /api/users/getdata
// http://localhost:3000/api/users/getdata

