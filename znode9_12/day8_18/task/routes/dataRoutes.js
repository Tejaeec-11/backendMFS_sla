
import express from "express";

import {
    addStudent,
    addProduct,
    addEmployee
} from "../controller/dataController.js";

const dataRoutes = express.Router();//Creates a router to manage API routes.

// Student route
dataRoutes.post("/students", addStudent);

// Product route
dataRoutes.post("/products", addProduct);

// Employee route
dataRoutes.post("/employees", addEmployee);
//When someone sends a POST request to /students, Express executes addStudent.
export default dataRoutes;
