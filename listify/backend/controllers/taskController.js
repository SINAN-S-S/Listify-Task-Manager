const mongoose = require("mongoose");

const Task = require("../models/Task");

const VALID_STATUSES = ["todo", "in-progress", "done"];
const VALID_FREQUENCIES = ["daily", "weekly", "monthly"];

// trim and remove empty or duplicate tags
const cleanTags = (tags) => {
    if (!Array.isArray(tags)) return [];

    const out = [];
    for (const tag of tags) {
        if (typeof tag !== "string") continue;

        const s = tag.trim();
        if (s && !out.includes(s)) out.push(s);
    }

    return out;
};

// build repeat object for task
const parseRepeat = (repeat, fallbackFreq = "weekly") => {
    if (!repeat?.enabled) {
        return {
            enabled: false,
            frequency: fallbackFreq,
            daysOfWeek: [],
            intervalLabel: "Off",
        };
    }

    const frequency = repeat.frequency || "weekly";
    const isWeekly = frequency === "weekly" && Array.isArray(repeat.daysOfWeek);
    const days = isWeekly ? repeat.daysOfWeek.filter((d) => typeof d === "string") : [];
    const label =
        typeof repeat.intervalLabel === "string" && repeat.intervalLabel.trim()
            ? repeat.intervalLabel.trim()
            : "Every week";

    return {
        enabled: true,
        frequency,
        daysOfWeek: days,
        intervalLabel: label,
    };
};

// get tasks with search, status, and tag filters
const getTasks = async (req, res, next) => {
    try {
        const { search, status, tag } = req.query;
        const filter = { user: req.user._id };

        if (status !== undefined && status !== "" && status !== "all") {
            if (typeof status !== "string" || !VALID_STATUSES.includes(status)) {
                return res.status(400).json({ message: "Invalid status filter" });
            }

            filter.status = status;
        }

        if (tag !== undefined && tag !== "" && tag !== "all" && tag !== "Today") {
            if (typeof tag !== "string") {
                return res.status(400).json({ message: "Invalid tag filter" });
            }

            filter.tags = tag;
        }

        if (search !== undefined && search !== "") {
            if (typeof search !== "string") {
                return res.status(400).json({ message: "Invalid search query" });
            }

            if (search.trim()) {
                // escape special characters so search text is safe in a regex
                const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const regex = new RegExp(safeSearch, "i");
                filter.$or = [{ title: regex }, { description: regex }];
            }
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });
        const allUserTasks = await Task.find({ user: req.user._id }).select("tags");
        const tagCounts = {};

        for (const t of allUserTasks) {
            for (const name of t.tags || []) {
                tagCounts[name] = (tagCounts[name] || 0) + 1;
            }
        }

        res.json({
            tasks,
            counts: {
                total: allUserTasks.length,
                dailyRoutine: tagCounts["Daily Routine"] || 0,
                study: tagCounts["Study"] || 0,
                tags: tagCounts,
            },
        });
    } catch (error) {
        next(error);
    }
};

// get single task by id
const getTaskById = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json({ task });
    } catch (error) {
        next(error);
    }
};

// create a new task
const createTask = async (req, res, next) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({ message: "Invalid request body" });
        }

        const { title, description, status, emoji, color, tags, repeat, dueDate } = req.body;

        // validate input
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({ message: "Task title is required" });
        }

        if (description !== undefined && typeof description !== "string") {
            return res.status(400).json({ message: "Description must be a string" });
        }

        if (status !== undefined && status !== "") {
            if (typeof status !== "string" || !VALID_STATUSES.includes(status)) {
                return res.status(400).json({ message: "Invalid status" });
            }
        }

        if (emoji !== undefined && typeof emoji !== "string") {
            return res.status(400).json({ message: "Emoji must be a string" });
        }

        if (color !== undefined && typeof color !== "string") {
            return res.status(400).json({ message: "Color must be a string" });
        }

        if (tags !== undefined && !Array.isArray(tags)) {
            return res.status(400).json({ message: "Tags must be an array" });
        }

        if (repeat !== undefined) {
            if (!repeat || typeof repeat !== "object" || Array.isArray(repeat)) {
                return res.status(400).json({ message: "Invalid repeat settings" });
            }

            if (repeat.frequency && !VALID_FREQUENCIES.includes(repeat.frequency)) {
                return res.status(400).json({ message: "Invalid repeat frequency" });
            }
        }

        if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
            if (isNaN(Date.parse(dueDate))) {
                return res.status(400).json({ message: "Invalid due date" });
            }
        }

        const task = await Task.create({
            user: req.user._id,
            title: title.trim(),
            description: description ? description.trim() : "",
            status: status || "todo",
            emoji: emoji && emoji.trim() ? emoji.trim() : "📖",
            color: color && color.trim() ? color.trim() : "#FEF3C7",
            tags: cleanTags(tags),
            repeat: parseRepeat(repeat),
            dueDate: dueDate ? new Date(dueDate) : new Date(),
        });

        res.status(201).json({ task });
    } catch (error) {
        next(error);
    }
};

// update provided task fields
const updateTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({ message: "Invalid request body" });
        }

        const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        const { title, description, status, emoji, color, tags, repeat, dueDate } = req.body;

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({ message: "Task title cannot be empty" });
            }

            task.title = title.trim();
        }

        if (description !== undefined) {
            if (typeof description !== "string") {
                return res.status(400).json({ message: "Description must be a string" });
            }

            task.description = description.trim();
        }

        if (status !== undefined) {
            if (typeof status !== "string" || !VALID_STATUSES.includes(status)) {
                return res.status(400).json({ message: "Invalid status" });
            }

            task.status = status;
        }

        if (emoji !== undefined) {
            if (typeof emoji !== "string") {
                return res.status(400).json({ message: "Emoji must be a string" });
            }

            if (emoji.trim()) {
                task.emoji = emoji.trim();
            }
        }

        if (color !== undefined) {
            if (typeof color !== "string") {
                return res.status(400).json({ message: "Color must be a string" });
            }

            if (color.trim()) {
                task.color = color.trim();
            }
        }

        if (tags !== undefined) {
            if (!Array.isArray(tags)) {
                return res.status(400).json({ message: "Tags must be an array" });
            }

            task.tags = cleanTags(tags);
        }

        if (repeat !== undefined) {
            if (!repeat || typeof repeat !== "object" || Array.isArray(repeat)) {
                return res.status(400).json({ message: "Invalid repeat settings" });
            }

            if (repeat.frequency && !VALID_FREQUENCIES.includes(repeat.frequency)) {
                return res.status(400).json({ message: "Invalid repeat frequency" });
            }

            task.repeat = parseRepeat(repeat, task.repeat?.frequency);
        }

        if (dueDate !== undefined) {
            if (dueDate === null || dueDate === "" || isNaN(Date.parse(dueDate))) {
                return res.status(400).json({ message: "Invalid due date" });
            }

            task.dueDate = new Date(dueDate);
        }

        await task.save();

        res.json({ task });
    } catch (error) {
        next(error);
    }
};

// delete task by id
const deleteTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json({ message: "Task deleted successfully", id: req.params.id });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
};
