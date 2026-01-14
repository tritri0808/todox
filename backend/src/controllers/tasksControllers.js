import Task from "../models/Task.js";

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Loi khi lay danh sach task:", error);
    res.status(500).json({ message: "Loi server" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    const task = new Task({ title });
    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Loi khi tao task:", error);
    res.status(500).json({ message: "Loi server" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status, completedAT } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, status, completedAT },
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Khong tim thay task" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Loi khi cap nhat task:", error);
    res.status(500).json({ message: "Loi server" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Khong tim thay task" });
    }
    res.status(200).json({ message: "Xoa task thanh cong" });
  } catch (error) {
    console.error("Loi khi xoa task:", error);
    res.status(500).json({ message: "Loi server" });
  }
};
