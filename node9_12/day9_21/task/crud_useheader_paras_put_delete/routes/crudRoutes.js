import express from 'express'
import { addingDatas,gettingDatas,getByIdDatas,updateDatas,deletedatas } from '../controllers/crudControllers.js'

const routes = express.Router()


//http://localhost:5000/api/crud/register
//http://localhost:5000/api/crud/getdatas
//http://localhost:5000/api/crud/getdatasone/YOUR_ID      //Replace YOUR_ID with the MongoDB _id
//http://localhost:5000/api/crud/updatedatas/YOUR_ID
//http://localhost:5000/api/crud/deletedata/YOUR_ID

routes.post("/register",addingDatas)// POST - Add data /Body → raw → JSON

routes.get("/getdatas",gettingDatas)// GET - Get all data

routes.get("/getdatasone/:userid",getByIdDatas)// GET - Get one data using ID

routes.put("/updatedatas/:userid",updateDatas)// PUT - Update data using ID -Body → raw → JSON

routes.delete("/deletedata/:userid",deletedatas)// DELETE - Delete data using ID

export default routes