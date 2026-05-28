const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");
const { authMiddleware } = require("../middlewares/authMiddleware");

router.get("/", authMiddleware, controller.getAllStudents);
router.post("/", authMiddleware, controller.addStudent);
router.put("/marks", authMiddleware, controller.updateMarks);
router.delete("/", authMiddleware, controller.deleteStudent);

module.exports = router;