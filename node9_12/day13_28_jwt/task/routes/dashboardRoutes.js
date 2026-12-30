//Task 5 – Protect the dashboard route using authentication middleware.


import express from "express";

import authenticate from "../middleware/task5Authenticate.js";
import getDashboard from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/dashboard", authenticate, getDashboard);

export default router;
