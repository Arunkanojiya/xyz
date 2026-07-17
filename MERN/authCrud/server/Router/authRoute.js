import { Router } from "express";
import { loginValidation, signupValidation } from "../Middleware/authMiddleware.js";
import { login, signup } from "../controller/authController.js";

const route = Router();

route.post('/signup',signupValidation,signup)
route.post('/login',loginValidation,login)


export default route;