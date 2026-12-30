import express from 'express'
import { taskAdd,gettasks,deleteTask,updateTask } from '../controllers/crudController.js'


// http://localhost:5000/api/crud/taskadd
// http://localhost:5000/api/crud/gettask
// http://localhost:5000/api/crud/deletetask
// http://localhost:5000/api/crud/updatetask
const routes = express.Router()


routes.post("/taskadd",taskAdd)
routes.get("/gettask",gettasks)

routes.put("/updatetask/:userid",updateTask)
routes.delete("/deletetask/:userid",deleteTask)
export default routes