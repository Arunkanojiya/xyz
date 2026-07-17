import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { mongoConnect } from "./database.js";
import BookRoute from "./routes/book.routes.js";
import cluster from "cluster";
import os from "os";

dotenv.config();

const numCPUs = os.cpus().length;
const PORT = process.env.PORT || 3000;

if (cluster.isPrimary) {
    console.log(`Primary process PID: ${process.pid}`);
    console.log(`Starting ${numCPUs} workers...`);

    // Fork workers
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    // Restart a worker if it dies
    cluster.on("exit", (worker, code, signal) => {
        console.log(`Worker ${worker.process.pid} died. Restarting...`);
        cluster.fork();
    });

} else {
    // Worker process — runs the Express app
    const app = express();

    app.use(express.json());
    app.use(cors());
    app.get("/", (req, res) => {
    res.status(200).send("OK");
});

    app.use("/api/book", BookRoute);

    app.listen(PORT, () => {
        mongoConnect();
        console.log(`Worker ${process.pid} is running on port ${PORT}`);
    });
}
