export const CARD_COLORS = [
    "#C8FAD0",
    "#BC71D6",
    "#FAD7C0",
    "#CAFBF6",
    "#FDFB6E",
    "#47FC1D",
    "#5AF3C2",
    "#5A81F7",
    "#9A88F7",
    "#D53AF9",
    "#CA738A",
    "#F60C0C",
    "#EFEFF2",
];

export const TASK_STATUSES = [
    { value: "todo", label: "To Do" },
    { value: "in-progress", label: "In Progress" },
    { value: "done", label: "Done" },
];

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const REPEAT_FREQUENCIES = [
    { value: "daily", label: "Daily", intervalLabel: "Every day" },
    { value: "weekly", label: "Weekly", intervalLabel: "Every week" },
    { value: "monthly", label: "Monthly", intervalLabel: "Every month" },
];

export const DEFAULT_TAGS = ["Daily Routine", "Study"];

export const EMOJI_OPTIONS = [
    "📖",
    "📝",
    "💻",
    "🏃",
    "🎯",
    "📚",
    "🛒",
    "☕",
    "🎨",
    "💡",
    "✅",
    "📅",
    "🎵",
    "🧹",
    "🍎",
    "🚀",
];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// format local date as YYYY-MM-DD
export const toDateKey = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;
};

// pick dark or light text based on background brightness
export const isDarkColor = (hex) => {
    if (!hex) {
        return false;
    }

    const clean = String(hex).replace("#", "");

    if (clean.length !== 6) {
        return false;
    }

    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);

    // perceived brightness formula from 0 to 1
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.58;
};
