import express from "express";
import urlRoute from "../url-shortner/routes/url.js";
import { connectToMongoDB } from "../url-shortner/db/db.js";
import urlRouteID from "../url-shortner/routes/url.js"

const app = express();
const PORT = 8000;

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(()=>console.log("MongoDB is connected")
)
app.use(express.json())
app.use('/url', urlRoute)
app.use('/',urlRouteID)


app.listen(PORT, () => {
    console.log(`Server Stareted at PORT ${PORT}`);
})