import fs, { readFileSync } from "fs";

//non-blocking
fs.readFile('example.txt' , 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    console.log("File content:", data);
})

//blocking

try {
    const data = readFileSync('example.txt','utf-8');
    console.log("File content (blocking):", data);

} catch (error) {
    console.error("Error reading file (blocking):", error);
}


// Example of writing to a file for non-blocking operation

// fs.writeFile('output.txt', 'hello world', (err) => {
//     if (err) {
//         console.error("Error writing file:", err);
//         return;
//     }
//     console.log("File written successfully");
// });


// Example of writing to a file for blocking operation

// try {
//     const data = fs.writeFileSync('output.txt', 'hello world!!','utf-8');
//     console.log("File written successfully (blocking)", data);
//     // console.log(data);
// } catch (error) {
//     console.log("Error writing file (blocking):", error);
// }

// Example of appending to a file for non-blocking operation

// fs.appendFile('output.txt', '\nHello, World!', (err) => {
//          if (err) {
//              console.error("Error appending to file:", err);
//            return;
// }})

// Example of appending to a file for blocking operation

// try {
//     fs.appendFileSync('output.txt', '\nHello, World!!!!', 'utf-8');
//     console.log("File appended successfully (blocking)");
// } catch (error) {
//     console.error("Error appending to file (blocking):", error);
// }


// unlink operation for non-blocking
// fs.unlink('output.txt', (err) => {
//     if (err) {
//         console.error("Error deleting file:", err);
//         return;
//     }
//     console.log("File deleted successfully");
// })

// unlink operation for blocking
// try {
//    fs.unlinkSync('example.txt','utf-8');
//     console.log("File deleted successfully (blocking)");
// } catch (error) {
//     console.error("Error deleting file (blocking):", error); 
// }