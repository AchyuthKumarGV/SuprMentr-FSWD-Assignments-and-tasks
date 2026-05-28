const http = require("http");

const server = http.createServer((req, res) => {
    
    if (req.url === "/") {
        res.end(`<h1>Welcome to Student Server</h1>`);
    }

    else if (req.url === "/students") {
        res.setHeader("Content-Type", "application/json");

        const students = [
            { name: "Amit", course: "AI" },
            { name: "Riya", course: "FullStack" },
            { name: "Rahul", course: "DataScience" }
        ];

        res.end(JSON.stringify(students));
    }

    else if (req.url === "/courses") {
        res.setHeader("Content-Type", "application/json");

        const courses = ["AI", "ML", "FullStack", "DataScience"];

        res.end(JSON.stringify(courses));
    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server.listen(3000, () => {
    console.log("Student API running at http://localhost:3000");
});