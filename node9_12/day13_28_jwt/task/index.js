
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import task2Authenticate from "./middleware/task2AuthMiddleware.js";
import task4Auth from "./middleware/task4AuthMiddleware.js";
import task4Role from "./middleware/task4RoleMiddleware.js";

import dashboardRoutes from "./routes/dashboardRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Home route
app.get("/", (req, res) => {
    res.send("JWT Backend Server Running");
});

// Task 2 route
app.get("/api/task2", task2Authenticate, (req, res) => {
    res.status(200).json({
        message: "Task 2 authentication successful",
        user: req.user
    });
});

// Task 4 route
app.get(
    "/api/task4",
    task2Authenticate,
    task4Auth,
    task4Role,
    (req, res) => {
        res.status(200).json({
            message: "Task 4 admin access successful",
            user: req.user
        });
    }
);

// Task 5 route
app.use("/api", dashboardRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});








// - Task 1: Write the theory in your notes.
// - Task 2: Create task2AuthMiddleware.js.
// - Task 3: Create generateToken.js.
// - Task 4: Create task4RoleMiddleware.js.
// - Task 5: Create the controller, authentication middleware and route files.