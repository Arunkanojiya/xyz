import https from "https";

https.get("https://jsonplaceholder.typicode.com/posts/1", (res) => {
    let data = "";

    // Data chunk received
    res.on("data", chunk => {
        data += chunk;
    });

    // End of response
    res.on("end", () => {
        console.log("Response:", data);
    });

}).on("error", (err) => {
    console.error("Error:", err.message);
});
