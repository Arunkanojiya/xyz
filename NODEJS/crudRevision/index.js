import express from "express";
import dotenv from "dotenv";
import connectDb from "./db/db.js";
import Routes from "./routes/routes.js"
import cors from "cors"
dotenv.config({});
const app = express();

const PORT = process.env.PORT || 5000;
app.use(express.json())
app.use(cors())

app.use('/api',Routes)

connectDb()
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`server is running on port ${PORT}`);
    })
})
.catch((err)=>{
    console.log(err);
})
