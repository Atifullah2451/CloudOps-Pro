
const http = require("node:http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/") {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: "Welcome to CloudOps Pro!",
            status: "Application Running",
            environment: "Cloud & DevOps"
        }));
    } 
    else if (req.url === "/health") {
        res.writeHead(200);
        res.end(JSON.stringify({
            status: "healthy",
            timestamp: new Date().toISOString()
        }));
    } 
    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            error: "Route not found"
        }));
    }
});

server.listen(PORT, () => {
    console.log(`CloudOps Pro running on port ${PORT}`);
});
