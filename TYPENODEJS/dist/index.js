import express from 'express';
import dotenv from 'dotenv';
import authRoute from './routes/authRoutes.js';
import swaggerUi from "swagger-ui-express";
import swaggerSpec from './config/swagger.js';
import { connectDB } from './config/db.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoute);
connectDB().catch((err) => {
    console.log(err);
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map