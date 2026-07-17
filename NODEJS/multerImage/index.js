import express from "express"
import dotenv from "dotenv";

import imageRoute from "./routes/image.js";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import path from "path";
dotenv.config({})
const app = express();

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


app.use(express.json())
app.use('/api', imageRoute)


//server static files from the uplaod and assets directory

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use("/uploads", express.static(path.join(__dirname, "uploads")))
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})