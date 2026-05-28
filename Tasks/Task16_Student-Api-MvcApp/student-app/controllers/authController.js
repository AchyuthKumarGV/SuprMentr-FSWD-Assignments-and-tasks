const User = require("../models/userModel");

exports.signup = (req, res) => {
  const { email, password } = req.body;

  const existingUser = User.findByEmail(email);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = User.addUser({ email, password }); 

  res.json({ message: "Signup successful", user });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  const user = User.findByEmail(email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: "Invalid password" });
  }

  res.json({ message: "Login successful" });
};