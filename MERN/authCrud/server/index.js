import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import { ConnectDB } from "./DB/db.js";
import authRoute from "./Router/authRoute.js"
import productsRoute from "./Router/products.js"
// import employeeRoute from "./Router/employeeRoute.js"
dotenv.config({})
const app = express()
const PORT = process.env.PORT || 5000;
app.use(express.json())
app.use(cors())

app.use('/api/auth', authRoute)
app.use('/api', productsRoute)
// app.use('/api/employee',employeeRoute )



ConnectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is Running on ${PORT}`);
        })
    })
    .catch((err) => {
        console.log(err);
    })