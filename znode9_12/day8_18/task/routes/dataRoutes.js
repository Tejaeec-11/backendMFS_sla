
import express from "express";

import {
    addStudent,
    addProduct,
    addEmployee
} from "../controller/dataController.js";

const dataRoutes = express.Router();

// Student route
dataRoutes.post("/students", addStudent);

// Product route
dataRoutes.post("/products", addProduct);

// Employee route
dataRoutes.post("/employees", addEmployee);

export default dataRoutes;
