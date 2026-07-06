import express from "express";
import { login, register } from "../controllers/authController.js";
import { createSos } from "../controllers/sosController.js";

const router = express.Router();

// LOGIN
router.post("/login", login);

// REGISTER
router.post("/register", register);

// 🚨 SOS ROUTE (இது தான் நீ கேட்டது)
router.post("/sos", createSos);

export default router;