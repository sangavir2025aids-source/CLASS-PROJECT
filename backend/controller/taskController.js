const Task = require("../models/Task"); // Replace 'Task' with your exact filename in /models



// 1. CREATE - Allocate a task using taskId and userId
const createTask = async (req, res) => {
  try {
    const { taskId, userId, title, description, status, dueDate } = req.body;

    // Check if taskId already exists
    const existingTask = await Task.findOne({ taskId });
    if (existingTask) {
      return res.status(400).json({ message: `Task ID ${taskId} already exists` });
    }

    const newTask = new Task({
      taskId,
      userId,
      title,
      description,
      status,
      dueDate,
    });

    const savedTask = await newTask.save();
    res.status(201).json({
      message: "Task allocated successfully",
      task: savedTask,
    });
  } catch (error) {
    res.status(400).json({ message: "Error creating task", error: error.message });
  }
};

// 2. READ - Get all allocated tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: 1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tasks", error: error.message });
  }
};

// 3. DELETE - Delete a task using taskId
const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({ taskId: req.params.taskId });
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found with this Task ID" });
    }
    res.status(200).json({
      message: "Task deleted successfully",
      taskId: req.params.taskId,
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting task", error: error.message });
  }
};

// 4. UPDATE - Update a task (e.g., reassign userId or change status) using taskId
const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { taskId: req.params.taskId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found with this Task ID" });
    }
    res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    res.status(400).json({ message: "Error updating task", error: error.message });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  deleteTask,
  updateTask,
};
