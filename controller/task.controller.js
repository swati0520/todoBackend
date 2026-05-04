import asyncHandler from "express-async-handler";
import Task from "../model/task.model.js";
import User from "../model/user.model.js";

const createTask = asyncHandler(async (req, res) => {
  const { title, description, category, dueDate, time, color, isImportant } =
    req.body;

  if (!title || !category) {
    return res.status(400).json({
      success: false,
      message: "Title and category are required",
    });
  }

  const validCategories = [
    "All",
    "Work",
    "Personal",
    "Wishlist",
    "Meeting",
    "Health",
  ];
  if (!validCategories.includes(category)) {
    return res.status(400).json({
      success: false,
      message: "Invalid category",
    });
  }

  const task = await Task.create({
    title: title.trim(),
    description,
    category,
    dueDate,
    time,
    color,
    isImportant,
    user: req.user._id,
  });

  return res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task,
  });
});

const getTasksList = asyncHandler(async (req, res) => {
  let {
    page = 1,
    limit = 10,
    category,
    isCompleted,
    isImportant,
    search,
    sortBy = "createdAt",
    order = "desc",
  } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  const skip = (page - 1) * limit;

  let filter = {
    user: req.user._id,
  };

  if (category && category !== "All") {
    filter.category = category;
  }

  if (isCompleted !== undefined) {
    filter.isCompleted = isCompleted === "true";
  }

  if (isImportant !== undefined) {
    filter.isImportant = isImportant === "true";
  }

  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  const sortOrder = order === "asc" ? 1 : -1;

  const tasks = await Task.find(filter)
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limit);

  const totalTasks = await Task.countDocuments(filter);

  return res.status(200).json({
    success: true,
    message: "Tasks fetched successfully",
    data: tasks,
    pagination: {
      total: totalTasks,
      page,
      limit,
      totalPages: Math.ceil(totalTasks / limit),
    },
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const {
    title,
    description,
    category,
    dueDate,
    time,
    color,
    isCompleted,
    isImportant,
  } = req.body;

  const task = await Task.findById(id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: "Not authorized to update this task",
    });
  }

  const validCategories = ["All", "Work", "Personal", "Wishlist"];
  if (category && !validCategories.includes(category)) {
    return res.status(400).json({
      success: false,
      message: "Invalid category",
    });
  }

  task.title = title ? title.trim() : task.title;
  task.description = description ?? task.description;
  task.category = category ?? task.category;
  task.dueDate = dueDate ?? task.dueDate;
  task.time = time ?? task.time;
  task.color = color ?? task.color;
  task.isCompleted = isCompleted !== undefined ? isCompleted : task.isCompleted;
  task.isImportant = isImportant !== undefined ? isImportant : task.isImportant;

  const updatedTask = await task.save();

  return res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: updatedTask,
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findById(id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  
  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: "Not authorized to delete this task",
    });
  }

  await task.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
});

const bulkUpdateTasks = asyncHandler(async (req, res) => {
  const { taskIds, updates } = req.body;

  if (!Array.isArray(taskIds) || taskIds.length === 0) {
    return res.status(400).json({
      success: false,
      message: "taskIds must be a non-empty array",
    });
  }

  if (!updates || typeof updates !== "object") {
    return res.status(400).json({
      success: false,
      message: "updates object is required",
    });
  }

  const validIds = taskIds.filter((id) => mongoose.Types.ObjectId.isValid(id));

  if (validIds.length === 0) {
    return res.status(400).json({
      success: false,
      message: "No valid task IDs provided",
    });
  }

  const allowedFields = ["isCompleted"];

  const sanitizedUpdates = {};
  for (let key of allowedFields) {
    if (updates[key] !== undefined) {
      sanitizedUpdates[key] = updates[key];
    }
  }

  if (Object.keys(sanitizedUpdates).length === 0) {
    return res.status(400).json({
      success: false,
      message: "No valid fields provided for update",
    });
  }


  const bulkOps = validIds.map((id) => ({
    updateOne: {
      filter: {
        _id: id,
        user: req.user._id,
      },
      update: {
        $set: sanitizedUpdates,
      },
    },
  }));

  const result = await Task.bulkWrite(bulkOps);

  return res.status(200).json({
    success: true,
    message: "Tasks updated successfully",
    result: {
      matched: result.matchedCount,
      modified: result.modifiedCount,
    },
  });
});

const getCalendarTasks = asyncHandler(async (req, res) => {
  let { year, month } = req.query;

  const now = new Date();
  year = parseInt(year) || now.getFullYear();
  month = parseInt(month) || now.getMonth() + 1; // 1-12

  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);

  const tasks = await Task.find({
    user: req.user._id,
    dueDate: {
      $gte: startDate,
      $lte: endDate,
    },
  }).sort({ dueDate: 1 });

  const groupedTasks = {};

  tasks.forEach((task) => {
    if (!task.dueDate) return;

    const dateKey = task.dueDate.toISOString().split("T")[0];

    if (!groupedTasks[dateKey]) {
      groupedTasks[dateKey] = [];
    }

    groupedTasks[dateKey].push(task);
  });

  return res.status(200).json({
    success: true,
    message: "Calendar tasks fetched successfully",
    data: {
      month,
      year,
      tasks,
      groupedTasks,
    },
  });
});

export {
  createTask,
  getTasksList,
  updateTask,
  deleteTask,
  bulkUpdateTasks,
  getCalendarTasks,
};
