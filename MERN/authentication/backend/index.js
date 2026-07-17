import express from "express"
import dotenv from "dotenv"
import { connectionDB } from "./models/db.js";
import bodyParser from "body-parser";
import authRouter from "./Router/authRouter.js"
import productsRouter from "./Router/productsRouter.js"
import cors from "cors"

dotenv.config({
    path:'./.env'
})

const app = express();

const PORT = process.env.PORT || 9000;

app.use(bodyParser.json());

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true,
}))

app.use('/auth', authRouter)
app.use('/products', productsRouter)



connectionDB()
.then(()=>{
    app.listen( PORT, () => {
        console.log(`Server is running on port: ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log("Mongodb connection failed",err)
})