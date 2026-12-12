const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authmiddleware");
const {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
} = require("../controller/taskController");

// Protected routes: only logged-in users with a valid token can manage tasks
router.post("/", authMiddleware, createTask);
router.get("/", authMiddleware, getAllTasks);
router.put("/:taskId", authMiddleware, updateTask);
router.delete("/:taskId", authMiddleware, deleteTask);

module.exports = router;
