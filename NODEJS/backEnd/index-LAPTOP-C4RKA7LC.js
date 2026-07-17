import express from "express"
import { app } from "./utility/app.js";
import connectDB from "./db/index.js"
import dotenv from 'dotenv';
dotenv.config({
    path: './.env'
})


connectDB()
    .then(() => {
        app.listen(process.env.PORT || 9000, () => {
            console.log(`server is running at port: ${process.env.PORT}`);

        })
    })
    .catch((err) => {
        console.log("MONGO DB connection failed!!", err);
    })



