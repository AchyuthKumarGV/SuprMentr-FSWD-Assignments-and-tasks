const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
app.get("/", (req, res) => {
    res.send(`
        <h1>🚀 Server Running Successfully</h1>
        <p>➡️ To Get all files: http://localhost:3000/files</p>
        <p>➡️ To Read file: http://localhost:3000/file/file1.txt</p>
        <p>➡️ To Copy file: http://localhost:3000/copy/file1.txt</p>
    `);
});

const folderPath = path.join(__dirname, "test-folder");

app.get("/files", (req, res) => {
    fs.readdir(folderPath, (err, files) => {
        if (err) {
            return res.status(500).json({ error: "Unable to read folder" });
        }
        res.json({ files });
    });
});

app.get("/file/:name", (req, res) => {
    const fileName = req.params.name;
    const filePath = path.join(folderPath, fileName);

    fs.readFile(filePath, "utf-8", (err, data) => {
        if (err) {
            return res.status(404).json({ error: "File not found" });
        }
        try {
            const formatted = JSON.stringify(JSON.parse(data), null, 2);
            res.send(`<pre>${formatted}</pre>`);
        } catch {
            res.send(`<pre>${data}</pre>`);
}
    });
});

app.get("/copy/:name", (req, res) => {
    const fileName = req.params.name;

    const source = path.join(folderPath, fileName);
    const destination = path.join(folderPath, "copy-" + fileName);

    fs.copyFile(source, destination, (err) => {
        if (err) {
            return res.status(500).json({ error: "Copy failed" });
        }
        res.send("File copied successfully");
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});