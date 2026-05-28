const http = require("http");

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html");

    const now = new Date().toLocaleString();

    if (req.url === "/") {
        res.end(`<h1>Welcome to My Website</h1><p>${now}</p>`);
    }

    else if (req.url === "/about") {
        res.end(`<h1>About Page</h1><p>About us content</p><p>${now}</p>`);
    }

    else if (req.url === "/services") {
        res.end(`<h1>Services Page</h1><p>Our services</p><p>${now}</p>`);
    }

    else if (req.url === "/contact") {
        res.end(`<h1>Contact Page</h1><p>Contact info</p><p>${now}</p>`);
    }

    else {
        res.statusCode = 404;
        res.end("<h1>404 Page Not Found</h1>");
    }
});

server.listen(4000, () => {
    console.log("Website running at http://localhost:4000");
});