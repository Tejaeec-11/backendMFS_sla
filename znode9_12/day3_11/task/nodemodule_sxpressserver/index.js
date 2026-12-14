//.env
import express from "express";

import fsDetails from "./functions/fsDetails.js";
import pathDetails from "./functions/pathDetails.js";
import osDetails from "./functions/osDetails.js";

const app = express();

app.get("/", (req, res) => {
    res.send("Express Server Running");
});

app.get("/fs", (req, res) => {
    res.json(fsDetails());
});

app.get("/path", (req, res) => {
    res.json(pathDetails());
});

app.get("/os", (req, res) => {
    res.json(osDetails());
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
// Important: Understand the connection
// File	What it does
// index.js	Starts Express server and creates routes
// fsDetails.js	Works with files
// pathDetails.js	Works with paths
// osDetails.js	Gets system information