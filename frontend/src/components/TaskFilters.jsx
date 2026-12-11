import { TASK_STATUSES } from "../utils/constants";

const TaskFilters = ({ searchQuery, onSearchChange, statusFilter, onStatusChange }) => {
    return (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search tasks..."
                    aria-label="Search tasks"
                    className="w-full sm:w-56 bg-[#F8F9FB] dark:bg-gray-900 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 rounded-xl pl-9 pr-3 py-2 border border-gray-200 dark:border-gray-800 focus:outline-none focus:border-[#1A73F0]"
                />
                <svg
                    className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                </svg>
            </div>

            <div className="flex items-center gap-1 bg-[#F8F9FB] dark:bg-gray-900 p-1 rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
                <button
                    type="button"
                    onClick={() => onStatusChange("all")}
                    className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                        statusFilter === "all"
                            ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                            : "text-gray-600 dark:text-gray-400"
                    }`}
                >
                    All
                </button>
                {TASK_STATUSES.map((s) => (
                    <button
                        key={s.value}
                        type="button"
                        onClick={() => onStatusChange(s.value)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                            statusFilter === s.value
                                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                                : "text-gray-600 dark:text-gray-400"
                        }`}
                    >
                        {s.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TaskFilters;
