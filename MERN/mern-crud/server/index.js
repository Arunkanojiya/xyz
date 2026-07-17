import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./db/db.js"
import createRoute from "./routes/users.js"
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000 
app.use(express.json({limit:"16kb"}))
app.use(cors())

app.use('/api/user',createRoute)


connectDB()
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is running on ${PORT}`);
    })
})
.catch((err)=>{
    console.log(err);
    
})


