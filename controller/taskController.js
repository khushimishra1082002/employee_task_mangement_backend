const Task = require("../models/task");

const getAllTasksController = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments();

    const tasks = await Task.find()
      .populate("assigned_to", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      total_Tasks: totalTasks,
      tasks,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createTaskController = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
    });

    res.status(201).json({
      message: "Task Created Successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const assignTaskController = async (req, res) => {
  try {
    const { taskId } = req.params;
    console.log("Received Task ID:", taskId);
    const { assigned_to } = req.body;

    const task = await Task.findByIdAndUpdate(
      taskId,
      { assigned_to },
      { new: true, runValidators: true }
    ).populate("assigned_to", "name email role");

    if (!task) {
      return res.status(404).json({
        message: "Task Not Found",
      });
    }

    res.status(200).json({
      message: "Task Assigned Successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const removeTaskAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    task.assigned_to = null;

    await task.save();

    return res.status(200).json({
      success: true,
      message: "Task assignment removed successfully",
      task,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const getSingleTaskController = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id).populate(
      "assigned_to",
      "name email role"
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatetaskController = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, description, status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const deleteTaskController = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      message: "Task deleted successfully",
      id: deletedTask._id,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllTasksController,
  createTaskController,
  assignTaskController,
  getSingleTaskController,
  updatetaskController,
  deleteTaskController,
  removeTaskAssignment
};
