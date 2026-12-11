import { useState } from "react";

import ColorPicker from "./ColorPicker";
import TagInput from "./TagInput";
import RepeatSection from "./RepeatSection";
import {
    CARD_COLORS,
    EMOJI_OPTIONS,
    REPEAT_FREQUENCIES,
    TASK_STATUSES,
} from "../utils/constants";

const TaskForm = ({ initialData, availableTags = [], onSubmit, onCancel, loading }) => {
    const isEditing = Boolean(initialData?._id);
    const defaultDays = isEditing ? [] : ["Sat", "Sun"];

    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        description: initialData?.description || "",
        status: initialData?.status || "todo",
        emoji: initialData?.emoji || "",
        color: initialData?.color || CARD_COLORS[0],
        tags: initialData?.tags || [],
        repeatEnabled: Boolean(initialData?.repeat?.enabled),
        frequency: initialData?.repeat?.frequency || "weekly",
        daysOfWeek: initialData?.repeat?.daysOfWeek || defaultDays,
    });
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [titleError, setTitleError] = useState("");

    // update one field in form state
    const updateField = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // toggle weekday for weekly repeat
    const toggleDay = (day) => {
        if (!formData.repeatEnabled) {
            return;
        }

        const nextDays = formData.daysOfWeek.includes(day)
            ? formData.daysOfWeek.filter((d) => d !== day)
            : [...formData.daysOfWeek, day];

        updateField("daysOfWeek", nextDays);
    };

    // validate and submit task form
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            setTitleError("Please enter a task name");

            return;
        }

        setTitleError("");

        const matchedFreq = REPEAT_FREQUENCIES.find((f) => f.value === formData.frequency);
        const intervalLabel = matchedFreq?.intervalLabel || "Every week";
        const days =
            formData.repeatEnabled && formData.frequency === "weekly" ? formData.daysOfWeek : [];

        onSubmit({
            title: formData.title.trim(),
            description: formData.description.trim(),
            status: formData.status,
            emoji: formData.emoji || "📖",
            color: formData.color,
            tags: formData.tags,
            repeat: {
                enabled: formData.repeatEnabled,
                frequency: formData.frequency,
                daysOfWeek: days,
                intervalLabel: formData.repeatEnabled ? intervalLabel : "Off",
            },
        });
    };

    return (
        <form onSubmit={handleSubmit} className="relative pb-20 flex flex-col gap-6">
            {/* title, emoji picker, status, and cancel */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex items-center gap-3">
                    <h1 className="text-[26px] font-bold text-gray-900 dark:text-white">
                        {isEditing ? "Edit Task" : "New Task"}
                    </h1>
                    <button
                        type="button"
                        onClick={() => setShowEmojiPicker((prev) => !prev)}
                        aria-label="Choose task emoji"
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        {formData.emoji ? (
                            <span className="text-xl">{formData.emoji}</span>
                        ) : (
                            <svg
                                className="w-6 h-6 text-gray-900 dark:text-white"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 2a10 10 0 1010 10h-2a8 8 0 11-8-8V2zm-3 8a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm6 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-6.5 4.5a4.5 4.5 0 007 0l1.2 1a6 6 0 01-9.4 0l1.2-1z" />
                                <path d="M19 2v3h3v2h-3v3h-2V7h-3V5h3V2h2z" />
                            </svg>
                        )}
                    </button>

                    {showEmojiPicker && (
                        <div className="absolute left-0 top-11 z-20 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-3 w-56 grid grid-cols-4 gap-2">
                            {EMOJI_OPTIONS.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => {
                                        updateField("emoji", item);
                                        setShowEmojiPicker(false);
                                    }}
                                    className={`text-xl p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 ${formData.emoji === item ? "bg-blue-50 dark:bg-gray-800" : ""
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Status:
                    </span>
                    {TASK_STATUSES.map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() => updateField("status", item.value)}
                            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${formData.status === item.value
                                    ? "bg-[#1A73F0] text-white border-[#1A73F0]"
                                    : "bg-[#F8F9FB] dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={onCancel}
                        className="ml-2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                    >
                        Cancel
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <div className="bg-[#F8F9FB] dark:bg-gray-900 rounded-[10px] px-5 pt-3.5 pb-2.5">
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => {
                            updateField("title", e.target.value);

                            if (titleError) {
                                setTitleError("");
                            }
                        }}
                        placeholder="Name your new task"
                        className="w-full bg-transparent text-sm text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border-b border-gray-300/90 dark:border-gray-700 pb-1.5 focus:outline-none focus:border-[#1A73F0]"
                    />
                    {titleError && <p className="text-xs text-red-500 mt-1">{titleError}</p>}
                </div>

                <div className="bg-[#F8F9FB] dark:bg-gray-900 rounded-[10px] px-5 pt-3.5 pb-2.5">
                    <input
                        type="text"
                        value={formData.description}
                        onChange={(e) => updateField("description", e.target.value)}
                        placeholder="Describe your new task"
                        className="w-full bg-transparent text-sm text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border-b border-gray-300/90 dark:border-gray-700 pb-1.5 focus:outline-none focus:border-[#1A73F0]"
                    />
                </div>
            </div>

            {/* card color */}
            <ColorPicker
                selectedColor={formData.color}
                onChange={(color) => updateField("color", color)}
            />

            {/* repeat and tags */}
            <div className="bg-white dark:bg-gray-900 rounded-[16px] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.07)] border border-gray-100/80 dark:border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
                <RepeatSection
                    repeatEnabled={formData.repeatEnabled}
                    onToggleRepeat={() => updateField("repeatEnabled", !formData.repeatEnabled)}
                    frequency={formData.frequency}
                    onChangeFrequency={(frequency) => updateField("frequency", frequency)}
                    daysOfWeek={formData.daysOfWeek}
                    onToggleDay={toggleDay}
                />
                <TagInput
                    selectedTags={formData.tags}
                    availableTags={availableTags}
                    onChange={(tags) => updateField("tags", tags)}
                />
            </div>

            {/* submit button */}
            <button
                type="submit"
                disabled={loading}
                aria-label="Save task"
                title="Save task"
                className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-12 h-12 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-[0_4px_16px_rgba(0,0,0,0.14)] hover:scale-105 transition-transform flex items-center justify-center border border-gray-100 dark:border-gray-700 disabled:opacity-60"
            >
                {loading ? (
                    <span className="w-5 h-5 border-2 border-[#1A73F0] border-t-transparent rounded-full animate-spin" />
                ) : (
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                )}
            </button>
        </form>
    );
};

export default TaskForm;
