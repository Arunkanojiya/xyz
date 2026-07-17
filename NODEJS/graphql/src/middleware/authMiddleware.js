import jwt from "jsonwebtoken";


// export const authMiddleware = (req, res, next) => {
//     const auth = req.headers["authorization"].split(" ")[1];
//     if (!auth) {
//         return res.status(401).json({ message: "Authorization token missing" });
//     }
//     try {
//         const decoded = jwt.verify(auth,process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (error) {
//         return res.status(401).json({ message: "Invalid authorization token" });
//     }
// }

export const authMiddleware = async ({ req }) => {
  // Get token from "Authorization: Bearer <token>"
  const authHeader = req.headers["authorization"];

  // Check if header exists
  if (!authHeader) {
    return { user: null }; // no token found
  }

  // Extract token
  const token = authHeader.split(" ")[1];

  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // attach decoded data (like userId, email, etc.)
    return { user: decoded };
  } catch (error) {
    console.error("Invalid authorization token:", error.message);
    return { user: null };
  }
};