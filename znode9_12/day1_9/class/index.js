
import express from "express";

const app = express();

// Middleware
app.use(express.json());

// GET API
app.get("/", (req, res) => {
    res.send("Welcome to Node.js Backend");
});

// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
//http://localhost:5000/