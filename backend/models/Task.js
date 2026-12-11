const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: [true, "Task title is required"],
            trim: true,
            maxlength: [120, "Title cannot exceed 120 characters"],
        },
        description: {
            type: String,
            default: "",
            trim: true,
            maxlength: [1000, "Description cannot exceed 1000 characters"],
        },
        status: {
            type: String,
            enum: ["todo", "in-progress", "done"],
            default: "todo",
        },
        emoji: {
            type: String,
            default: "📖",
            trim: true,
        },
        color: {
            type: String,
            default: "#FEF3C7",
            trim: true,
        },
        tags: {
            type: [String],
            default: [],
        },
        repeat: {
            enabled: {
                type: Boolean,
                default: false,
            },
            frequency: {
                type: String,
                enum: ["daily", "weekly", "monthly"],
                default: "weekly",
            },
            daysOfWeek: {
                type: [String],
                default: [],
            },
            intervalLabel: {
                type: String,
                default: "Every week",
                trim: true,
            },
        },
        dueDate: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true },
);

module.exports = mongoose.model("Task", taskSchema);
