const Task = require("../models/Task");

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "In Progress", "Completed"];

const validate = (body, res, partial = false) => {
  const { title, dueDate, priority, status } = body;
  if (!partial || title !== undefined) {
    if (!title || !String(title).trim()) {
      res.status(400);
      throw new Error("Title is required");
    }
  }
  if (!partial || dueDate !== undefined) {
    if (!dueDate || isNaN(new Date(dueDate).getTime())) {
      res.status(400);
      throw new Error("A valid due date is required");
    }
  }
  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    res.status(400);
    throw new Error("Priority must be Low, Medium or High");
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    res.status(400);
    throw new Error("Status must be Pending, In Progress or Completed");
  }
};

exports.createTask = async (req, res, next) => {
  try {
    validate(req.body, res);
    const { title, description, dueDate, priority, status } = req.body;
    const task = await Task.create({ user: req.user._id, title, description, dueDate, priority, status });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const { search, status, priority, sort } = req.query;
    const query = { user: req.user._id };
    if (search) query.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    if (status && STATUSES.includes(status)) query.status = status;
    if (priority && PRIORITIES.includes(priority)) query.priority = priority;
    const order = sort === "desc" ? -1 : 1;
    const tasks = await Task.find(query).sort({ dueDate: order, createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    validate(req.body, res, true);
    const allowed = ["title", "description", "dueDate", "priority", "status"];
    const updates = {};
    allowed.forEach((k) => {
      if (req.body[k] !== undefined) updates[k] = req.body[k];
    });
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }
    res.json({ message: "Task deleted", id: task._id });
  } catch (err) {
    next(err);
  }
};
