import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { dbConnect } from "./database/index.js";
import authRoute from "./routes/users.route.js"
dotenv.config({})

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoute)

//if not use this route then the error response is not sent to the frontend use beacuse i using customError handler so this is must
app.use((err, req, res, next) => {
    console.error(err); // for debugging

    const status = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    res.status(status).json({ message });
});

app.listen(PORT, () => {
    dbConnect()
    console.log(`Server is running on port ${PORT}`)
})
