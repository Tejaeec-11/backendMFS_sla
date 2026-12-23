import express from 'express'//import Express because we need its Router feature.
import { addingStudentsData, getById, getStudentsData,getByquery } from '../controllers/studentsController.js'//We import them because the route file needs to execute those functions when requests arrive.

const sturoutes = express.Router()//create a separate route Think of it as a place where we organize our API routes.

sturoutes.post("/add",addingStudentsData)// http://localhost:5000/api/students/add = post = add studet in body 

sturoutes.get("/getdata",getStudentsData)// http://localhost:5000/api/students/getdata = get = get all student 
sturoutes.get("/getbyid/:userid",getById)// http://localhost:5000/api/students/getbyid/1797398723133 =get = get student by id
sturoutes.get("/getbyQuery",getByquery)// http://localhost:5000/api/students/getbyQuery = get = get query paramter send in 1query,normal query...same as post in query add datain ?key:valu&

export default sturoutes//We export the router so that index.js can import and use it.
// Meaning:
// - sturoutes.post() – Create a POST API.
// - "/add" – API endpoint.
// - addingStudentsData – Function that executes when this API receives a POST request.Meaning:

