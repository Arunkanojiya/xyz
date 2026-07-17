import { createServer } from "http";
const server = createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    //handle the request 
    if (req.url === "/") {
        res.writeHead(200);
        res.end(JSON.stringify({ message: "Welcome to the Home Page" }));
    }
});
server.listen(3000, () => {
    console.log("Server is running on 3000");
});
//# sourceMappingURL=index1.js.map