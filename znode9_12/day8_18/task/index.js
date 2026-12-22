
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectdb from "./config/db.js";
import dataRoutes from "./routes/dataRoutes.js";

dotenv.config();

const app = express();

connectdb();

app.use(cors());
app.use(express.json());

app.use("/api", dataRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server created http://localhost:${PORT}`);
});
