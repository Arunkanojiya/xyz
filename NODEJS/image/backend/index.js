    import express from "express";
    import imageRoute from "./routes/image.js";
    import mongoose from "mongoose";
    import path from "path"
    import { fileURLToPath } from "url";
    import dotenv from "dotenv";
    dotenv.config()

    const app = express();
    const PORT = 4000;

    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("MongoDB connected");
    })
    .catch((err)=>{
        console.log(err);
    })

    app.use(express.json())
    app.use("/api/images",imageRoute)

    //server static files from the uplaod and assets directory

    const __filename = fileURLToPath(import.meta.url)
    const __dirname = path.dirname(__filename)

    app.use("/uploads",express.static(path.join(__dirname,"uploads")))
    app.listen(PORT,()=>{
        console.log(`Server is running on ${PORT}`);
    })
