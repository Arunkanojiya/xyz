import fs from "fs";
import http from "http";
import zlib from "zlib"


const server = http.createServer();

server.on('request', (req, res) => {
    //reading file in normal way
    // fs.readFile('./txt2.txt', 'utf-8', (err, data) => {
    //     if (err) {
    //         console.error("File read error:", err.message);
    //         res.end("File not found");
    //         return;
    //     }

    //     res.write(data);
    //     res.end();
    // });

    //reading the file using streams

    const rs = fs.createReadStream('./txt1.txt', { encoding: 'utf-8' });
    // rs.on('data', (chunk) => {
    //     res.write(chunk)
    // })
    
    // rs.on('end', () => {
    //     res.end();
    // })

    // rs.on('error', (error) => {
    //     console.log(error);
    // })

    //without using multiple line
    // rs.pipe(res)

    // how to use multiple pipe

    rs.pipe(zlib.createGzip())
    rs.pipe(fs.createWriteStream('file.zip'))


});

server.listen(3000, () => {
    console.log("Server is running on 3000");
});
