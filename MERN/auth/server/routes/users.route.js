import express from "express";
import { handleLogin, handleSignup } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/signup', handleSignup)
router.post('/login', handleLogin)

router.get('/data', authMiddleware, (req, res) => {
    try {
        res.json({ message: 'This is a protected route', userId: req.user.userId });
    } catch (error) {
        return res.status(400).json({ message: 'it is protected route'});

    }
})



export default router;