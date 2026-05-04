import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";
import userRouter from "./routes/user.routes.js";
import taskRouter from "./routes/task.routes.js";

dotenv.config({ quiet: true });

const app = express();

connectDB();

// ================= RATE LIMITERS =================

// Rate limitin for all routes
const globalLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 min
  max: 100, // 100
  message: {
    success: false,
    message: "Too many requests, please try again later",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Auth limiter (login/register)
const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 10, // stricter
  message: {
    success: false,
    message: "Too many attempts, try again later",
  },
});

app.use(globalLimiter);

// ================= MIDDLEWARE =================
app.use(
  cors({
    // origin: process.env.CLIENT_URL || "http://localhost:5173",
    origin: "*",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// ================= ROUTES =================

app.get("/", (req, res) => {
  res.send("backend is running");
});

// auth route limit
app.use("/api/v1/users", authLimiter, userRouter);

// normal limit
app.use("/api/v1/tasks", taskRouter);

// ================= SERVER =================
const server = createServer(app);
const port = process.env.PORT || 5000;

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
