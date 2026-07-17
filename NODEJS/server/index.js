// import http from "http"
// http.createServer((req,res)=>{
//     if(req.url === '/'){
//         res.end("hello world")
//     }else{
//         res.end("not found")
//     }
// }).listen(4000,()=>{
//     console.log("server is running on port 4000")
// })


import express from "express";
import { Server } from "socket.io";
import http from "http";
import path from "path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const app = express();

// Create HTTP server from Express app
const server = http.createServer(app);
const io = new Server(server); // Attach to HTTP server

// 👇 Define __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


app.get('/', (req, res) => {
 
    var options = {
        root: path.join(__dirname)
    }
    var fileName = 'index.html'
    res.sendFile(fileName, options)
})

io.on('connection',(socket)=>{
    console.log('A user Connected');
    
    socket.on('disconnect',()=>{
        console.log('A user disconnected');
        
    })
})


server.listen(3000, () => {
    console.log('Server is running on 3000');

})
