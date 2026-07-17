import express from "express";
import dotenv from "dotenv";
import mailRoute from "./routes/mail.route.js"
import { connectDB } from "./database/db.js";
dotenv.config({})

const app = express();
const PORT = process.env.PORT || 4000

app.use(express.json())
app.use("/api/mail/otp",mailRoute);

connectDB();

app.listen(PORT,() => {
    console.log(`Server is running on ${PORT}`);
})