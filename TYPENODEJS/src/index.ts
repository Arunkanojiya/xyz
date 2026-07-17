import express from 'express';
import dotenv from 'dotenv';
import authRoute from './routes/authRoutes.ts';
import swaggerUi from "swagger-ui-express";
import swaggerSpec from './config/swagger.ts';
import { connectDB } from './config/db.ts';
dotenv.config();
import morgan from 'morgan';
import cors from 'cors';
import blogRoute from './routes/blogRoutes.ts';
const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/docs', swaggerUi.serve,swaggerUi.setup(swaggerSpec))
app.use("/api/auth",authRoute)
console.log("Blog route loaded:", typeof blogRoute);
app.use("/api/blogs",blogRoute)

connectDB().catch((err) => {
    console.log(err);
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})