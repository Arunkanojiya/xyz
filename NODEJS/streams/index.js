import fs, { createReadStream, createWriteStream,  } from "fs";


//read stream
const read = createReadStream('./txt.txt', { encoding: 'utf-8' });
read.on('data', (chunks) => {
    console.log(chunks);
 })
read.on('error', (err) => {
    console.log(err);
})
read.on('end', () => {
    console.log("End of the file");
})


//write stream
const writeStream = createWriteStream('.txt1.txt',{encoding: 'utf-8'});
writeStream.write("Hellooo world ")
writeStream.write("\nworld")
writeStream.on('end',()=>{
console.log("finish");
})


//read and write both
const readStream = createReadStream('./txt.txt', { encoding: 'utf-8' });
const writeStreams = createWriteStream('./.txt1.txt', { encoding: 'utf-8' });
readStream.on('data', (chunks) => {
    writeStreams.write(chunks)
})

readStream.on('error', (error) => {
    console.log(error);
})
readStream.on('end', () => {
    writeStreams.end(); // 💡 Important: closes write stream
});

// const { createReadStream, createWriteStream } = require('fs');
const readStream = createReadStream('./txt.txt', { encoding: 'utf-8' });
const writeStream = createWriteStream('./.txt1.txt', { encoding: 'utf-8' });

readStream.pipe(writeStream);
