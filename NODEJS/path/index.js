import path from "path";

// Join paths
const fullPath = path.join("folder", "subfolder", "file.txt");
console.log(fullPath); 

// Get extension
console.log(path.extname("image.png")); // .png

// Get directory name
console.log(path.dirname("/user/home/file.txt")); // /user/home



// 3️⃣ path.basename()

// Gets the file name from a path.
const dir = path.dirname("/users/arun/file.txt");

console.log(dir);

// file.txt

// path.join() → combine paths
// path.resolve() → absolute path
// path.basename() → file name
// path.dirname() → folder name
// path.extname() → extension