import express from "express";
import { login } from "../controllers/AuthController";
import { loginValidator } from "../validators/AuthValidator";

const router = express.Router();

router.post("/login", loginValidator, login);

export default router;
