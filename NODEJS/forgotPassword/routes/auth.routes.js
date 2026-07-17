import express from "express";
import { forgotPasswordController, loginController, registerController, resetPasswordController } from "../controllers/auth.controller.js";
// import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/register',registerController);
router.post('/login',loginController);
router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password/:token", resetPasswordController);

export default router; 