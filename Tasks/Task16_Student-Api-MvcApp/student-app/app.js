const express = require("express");
const app = express();

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Student API running 🚀");
});

app.use("/auth", authRoutes);
app.use("/students", studentRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});