import express from "express";

import {
  register,
  login,
  dashboard,
  logout
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/dashboard", protect, dashboard);

router.post("/logout", logout);

export default router;