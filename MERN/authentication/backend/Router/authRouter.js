import { Router } from 'express';
import { loginValidation, signupValidation } from '../middleware/AuthValidation.js';
import { login, signup } from '../controllers/AuthController.js'; // Ensure the correct path and extension

const router = Router();

router.route('/login').post(loginValidation, login);
router.route('/signup').post(signupValidation, signup);

export default router;
