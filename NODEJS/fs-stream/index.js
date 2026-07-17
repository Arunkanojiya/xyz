// fs module 
const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

// app.get("/",(req,res)=>{
//     fs.readFile("./sample.txt",(err,data)=>{
//         res.end(data);
//     });
// });

app.get("/",(req,res)=>{
    const stream = fs.createReadStream("./sample.txt","utf-8");
    stream.on('data',(chunk)=> res.write(chunk));
    stream.on("end",()=> res.end());
})

app.listen(PORT,()=>{
    console.log(`Server Started at ${PORT}`);
})