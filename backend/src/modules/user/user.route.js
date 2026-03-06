import express from "express";
import { handleRegister, handleLogin } from "./user.controller.js";

const router = express.Router();

// Domain.com/api/users/register
router.post("/register", handleRegister);

// Domain.com/api/users/login
router.post("/login", handleLogin);

export default router;
