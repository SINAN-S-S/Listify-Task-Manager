import { useEffect } from "react";

import Calendar from "./Calendar";

const Sidebar = ({
    activeList,
    onSelectList,
    selectedDate = "",
    onSelectDate,
    counts = { total: 0, dailyRoutine: 0, study: 0, tags: {} },
    isOpen,
    onClose,
}) => {
    const lists = [
        { name: "Daily Routine", count: counts.dailyRoutine || 0 },
        { name: "Study", count: counts.study || 0 },
    ];

    for (const tag of Object.keys(counts.tags || {})) {
        if (tag !== "Daily Routine" && tag !== "Study") {
            lists.push({ name: tag, count: counts.tags[tag] || 0 });
        }
    }

    // close mobile drawer when pressing Escape
    useEffect(() => {
        if (!isOpen || !onClose) {
            return;
        }

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    // select list and close drawer
    const handleSelect = (name) => {
        onSelectList(name);

        if (onClose) {
            onClose();
        }
    };

    // select date and close drawer
    const handleDateSelect = (dateStr) => {
        if (onSelectDate) {
            onSelectDate(dateStr);
        }

        if (onClose) {
            onClose();
        }
    };

    const sidebarContent = (
        <aside className="w-[260px] h-full bg-white dark:bg-gray-950 border-r border-gray-200/80 dark:border-gray-800 px-5 py-6 flex flex-col gap-6 overflow-y-auto">
            <Calendar selectedDate={selectedDate} onSelectDate={handleDateSelect} />

            <div>
                <h3 className="text-xs font-bold text-gray-800 dark:text-gray-200 mb-2 px-2">
                    Tasks
                </h3>
                <button
                    type="button"
                    onClick={() => handleSelect("Today")}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-colors ${
                        activeList === "Today"
                            ? "bg-[#F8F9FB] dark:bg-gray-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-gray-900 dark:text-white font-medium"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900"
                    }`}
                >
                    <span>Today</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                        {counts.total || 0}
                    </span>
                </button>
            </div>

            <div>
                <h3 className="text-xs font-bold text-gray-800 dark:text-gray-200 mb-2 px-2">
                    Lists
                </h3>
                <div className="flex flex-col gap-1">
                    {lists.map((item) => (
                        <button
                            key={item.name}
                            type="button"
                            onClick={() => handleSelect(item.name)}
                            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-colors ${
                                activeList === item.name
                                    ? "bg-[#F8F9FB] dark:bg-gray-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-gray-900 dark:text-white font-medium"
                                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900"
                            }`}
                        >
                            <span className="truncate">{item.name}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                {item.count}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </aside>
    );

    return (
        <>
            <div className="hidden lg:block shrink-0">{sidebarContent}</div>
            {isOpen && (
                <div className="fixed inset-x-0 top-16 bottom-0 z-40 lg:hidden flex">
                    <div
                        className="fixed inset-x-0 top-16 bottom-0 bg-black/40"
                        onClick={onClose}
                        aria-hidden="true"
                    />
                    <div className="relative z-50 h-full">{sidebarContent}</div>
                </div>
            )}
        </>
    );
};

export default Sidebar;
