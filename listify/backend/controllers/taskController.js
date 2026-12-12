const mongoose = require("mongoose");

const Task = require("../models/Task");

const VALID_STATUSES = ["todo", "in-progress", "done"];
const VALID_FREQUENCIES = ["daily", "weekly", "monthly"];

// trim and remove empty or duplicate tags
const cleanTags = (tags) => {
    if (!Array.isArray(tags)) return [];

    const out = [];
    for (const tag of tags) {
        const s = String(tag).trim();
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

    return {
        enabled: true,
        frequency,
        daysOfWeek: isWeekly ? repeat.daysOfWeek : [],
        intervalLabel: repeat.intervalLabel || "Every week",
    };
};

// get tasks with search, status, tag, and date filters
const getTasks = async (req, res, next) => {
    try {
        const { search, status, tag, date, tzOffset } = req.query;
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

        if (date !== undefined && date !== "") {
            if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
                return res.status(400).json({ message: "Invalid date filter" });
            }

            // shift day boundaries by client timezone offset so local dates match
            const offsetMinutes = Number(tzOffset) || 0;
            const start = new Date(`${date}T00:00:00.000Z`);

            if (isNaN(start.getTime())) {
                return res.status(400).json({ message: "Invalid date filter" });
            }

            start.setUTCMinutes(start.getUTCMinutes() + offsetMinutes);
            const end = new Date(start.getTime() + 24 * 60 * 60 * 1000 - 1);
            filter.dueDate = { $gte: start, $lte: end };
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
        const { title, description, status, emoji, color, tags, repeat, dueDate } = req.body || {};

        // validate input
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({ message: "Task title is required" });
        }

        if (status !== undefined && status !== "") {
            if (typeof status !== "string" || !VALID_STATUSES.includes(status)) {
                return res.status(400).json({ message: "Invalid status" });
            }
        }

        if (repeat?.frequency && !VALID_FREQUENCIES.includes(repeat.frequency)) {
            return res.status(400).json({ message: "Invalid repeat frequency" });
        }

        const task = await Task.create({
            user: req.user._id,
            title: title.trim(),
            description: description ? String(description).trim() : "",
            status: status || "todo",
            emoji: emoji ? String(emoji).trim() || "📖" : "📖",
            color: color ? String(color).trim() || "#FEF3C7" : "#FEF3C7",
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

        const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        const { title, description, status, emoji, color, tags, repeat, dueDate } = req.body || {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({ message: "Task title cannot be empty" });
            }

            task.title = title.trim();
        }

        if (description !== undefined) {
            task.description = description ? String(description).trim() : "";
        }

        if (status !== undefined) {
            if (typeof status !== "string" || !VALID_STATUSES.includes(status)) {
                return res.status(400).json({ message: "Invalid status" });
            }

            task.status = status;
        }

        if (emoji !== undefined && String(emoji).trim()) {
            task.emoji = String(emoji).trim();
        }

        if (color !== undefined && String(color).trim()) {
            task.color = String(color).trim();
        }

        if (tags !== undefined) {
            task.tags = cleanTags(tags);
        }

        if (repeat !== undefined) {
            if (repeat?.frequency && !VALID_FREQUENCIES.includes(repeat.frequency)) {
                return res.status(400).json({ message: "Invalid repeat frequency" });
            }

            task.repeat = parseRepeat(repeat, task.repeat?.frequency);
        }

        if (dueDate !== undefined) {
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
