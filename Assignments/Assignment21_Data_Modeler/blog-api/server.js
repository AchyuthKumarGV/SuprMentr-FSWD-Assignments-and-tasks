const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Blog API is running...");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
const User = require("./models/User");

app.get("/add-user", async (req, res) => {
  const user = new User({
    name: "Darshan",
    email: "darshan@gmail.com",
    password: "123456"
  });

  await user.save();
  res.send("User saved in MongoDB");
});