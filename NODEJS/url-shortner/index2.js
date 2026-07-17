import { createServer } from "http";
import url from "url";

const http = createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const query = parsedUrl.query;
    console.log("username is :" + query.username);
    console.log("password is :" + query.password);

}).listen(4000) 