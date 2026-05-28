const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("🏠 Welcome to Hello Server!");
});

app.get("/about", (req, res) => {
    res.send("ℹ️ This is the About Page");
});

app.get("/contact", (req, res) => {
    res.send("📞 Contact us at: contact@example.com");
});

app.get("/services", (req, res) => {
    res.send("🛠️ Our services include Web Development and APIs");
});

app.use((req, res) => {
    res.status(404).send("❌ Page not found");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});