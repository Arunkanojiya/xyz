import jwt from "jsonwebtoken"

export const authMiddleware = async (req, res, next) => {

    try {
        const token = req.headers['authorization']?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized: Invalid or expired token' });
        }

        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded;
        next()
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Unauthorized: Invalid or expired token'
        })
    }
}