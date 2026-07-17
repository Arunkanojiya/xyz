import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
    userId?: string;
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction){
    try {
        const header = req.headers['authorization'];
        if (!header || !header.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Authorization header missing or malformed" });
        }

        const token = header.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Token missing" });
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new Error("JWT_SECRET is not defined in environment variables");
        }

        const decoded = jwt.verify(token, jwtSecret) as { userId: string };
        req.userId = decoded.userId;
        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
