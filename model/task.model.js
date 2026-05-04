import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    category: {
      type: String,
      enum: ["All", "Work", "Personal", "Wishlist", "Meeting", "Health"],
      required: true,
    },

    dueDate: {
      type: Date,
    },

  
    time: {
      type: String,
    },

    color: {
      type: String,
      // enum: ["blue", "red", "purple", "cyan", "orange"],
      default: "blue",
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },

    isImportant: {
      type: Boolean,
      default: false,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
