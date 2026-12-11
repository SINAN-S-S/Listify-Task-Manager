import { TASK_STATUSES, isDarkColor } from "../utils/constants";

const TaskCard = ({ task, onToggleDone, onStatusChange, onEdit, onDelete }) => {
    const isDone = task.status === "done";
    const darkBg = isDarkColor(task.color);

    const textClass = darkBg ? "text-white" : "text-gray-800";
    const mutedTextClass = darkBg ? "text-white/80" : "text-gray-600";
    const badgeBgClass = darkBg
        ? "bg-black/25 text-white border-white/25"
        : "bg-white/70 text-gray-700 border-gray-300/70";

    let checkboxClass = "border-gray-500 bg-white/50";

    if (isDone) {
        checkboxClass = "bg-[#1A73F0] border-[#1A73F0] text-white";
    } else if (darkBg) {
        checkboxClass = "border-white/70 bg-white/10";
    }

    return (
        <div
            style={{ backgroundColor: task.color || "#FEF3C7" }}
            className="w-full rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 transition-shadow hover:shadow-sm"
        >
            <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                <button
                    type="button"
                    onClick={() => onToggleDone(task)}
                    aria-label={isDone ? "Mark task as todo" : "Mark task as done"}
                    className={`w-5 h-5 mt-0.5 sm:mt-0 rounded border flex items-center justify-center shrink-0 transition-colors ${checkboxClass}`}
                >
                    {isDone && (
                        <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    )}
                </button>

                <span className="text-base shrink-0" aria-hidden="true">
                    {task.emoji || "📖"}
                </span>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <p
                            className={`text-sm font-medium truncate ${textClass} ${
                                isDone ? "line-through opacity-70" : ""
                            }`}
                        >
                            {task.title}
                        </p>
                        {task.repeat?.enabled && (
                            <span
                                className={`text-[11px] px-2 py-0.5 rounded-full border ${badgeBgClass}`}
                            >
                                {task.repeat.intervalLabel || task.repeat.frequency}
                            </span>
                        )}
                        {task.tags?.map((tag) => (
                            <span
                                key={tag}
                                className={`text-[11px] px-2 py-0.5 rounded-full border ${badgeBgClass}`}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    {task.description && (
                        <p className={`text-xs mt-0.5 line-clamp-1 ${mutedTextClass}`}>
                            {task.description}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task, e.target.value)}
                    aria-label="Change task status"
                    className={`text-xs font-medium rounded-lg px-2 py-1 border focus:outline-none cursor-pointer ${badgeBgClass}`}
                >
                    {TASK_STATUSES.map((s) => (
                        <option key={s.value} value={s.value} className="text-gray-900 bg-white">
                            {s.label}
                        </option>
                    ))}
                </select>

                <button
                    type="button"
                    onClick={() => onEdit(task._id)}
                    aria-label="Edit task"
                    title="Edit task"
                    className={`p-1.5 rounded-lg transition-colors ${
                        darkBg ? "text-white/90 hover:bg-black/20" : "text-gray-700 hover:bg-black/5"
                    }`}
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                    </svg>
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(task)}
                    aria-label="Delete task"
                    title="Delete task"
                    className={`p-1.5 rounded-lg transition-colors ${
                        darkBg
                            ? "text-white/90 hover:bg-black/20"
                            : "text-red-600 hover:bg-red-500/10"
                    }`}
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
