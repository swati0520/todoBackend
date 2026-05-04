import express from "express";
import {
  bulkUpdateTasks,
  createTask,
  deleteTask,
  getCalendarTasks,
  getTasksList,
  updateTask,
} from "../controller/task.controller.js";
import protect from "../middleware/user.auth.middleware.js";

const router = express.Router();

// task route
router.post("/", protect, createTask);

// task-list route
router.get("/task-list", protect, getTasksList);

// task update route
router.put("/:id", protect, updateTask);

// task delete route
router.delete("/delete/:id", protect, deleteTask);

// bulk task update route
router.put("/task-update/:id", protect, bulkUpdateTasks);

// bulk task update route
router.get("/get-calendar-tasks", protect, getCalendarTasks);

export default router;
