const express = require("express");
const router = express.Router();
const auth = require("../controllers/authController");
const { setLogin } = require("../middlewares/authMiddleware");

router.post("/signup", auth.signup);

router.post("/login", (req, res) => {
  auth.login(req, res);
  setLogin();
});

module.exports = router;