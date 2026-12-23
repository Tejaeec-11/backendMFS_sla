import express from 'express'
import { addingDatas,gettingDatas,getByIdDatas,updateDatas,deletedatas } from '../controllers/crudControllers.js'


const routes = express.Router()

// http://localhost:5000/api/crud/register 
// http://localhost:5000/api/crud/getdatas  
// http://localhost:5000/api/crud/getdatasone/6b2a9b336425a9b9b0061ed3 
// http://localhost:5000/api/crud/updatedatas/6b2a9b336425a9b9b0061ed3
// http://localhost:5000/api/crud/deletedata

routes.post("/register",addingDatas)//thunder use post register data in from f to b

routes.get("/getdatas",gettingDatas)//get all regiter data from b to f

routes.get("/getdatasone/:userid",getByIdDatas)//get data useing id url endpoint save join from  mongoes take any one id from user index b to f  then paste in link

routes.put("/updatedatas/:userid",updateDatas)//put use panni alread B iruka data vey id url endpoint save join vechi username,age,email change panla or updata 
routes.delete("/deletedata/:userid",deletedatas)//b irka id nuber url endpoint save join panni delete particular user 

export default routes