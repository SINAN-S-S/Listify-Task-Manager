import { useState } from "react";

import { WEEKDAYS } from "../utils/constants";

const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

const Calendar = () => {
    const today = new Date();
    const [viewDate, setViewDate] = useState(
        () => new Date(today.getFullYear(), today.getMonth(), 1),
    );
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    // convert sunday=0..saturday=6 to monday=0..sunday=6
    const leadingDays = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const cells = [];

    for (let i = leadingDays - 1; i >= 0; i--) {
        cells.push({
            day: daysInPrevMonth - i,
            cellClass: "text-gray-300 dark:text-gray-600",
        });
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const isToday =
            d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        const cellClass = isToday
            ? "bg-[#B9F6CA] text-gray-900 font-semibold"
            : "text-gray-700 dark:text-gray-200 font-medium";

        cells.push({ day: d, cellClass });
    }

    const remaining = (7 - (cells.length % 7)) % 7;

    for (let d = 1; d <= remaining; d++) {
        cells.push({
            day: d,
            cellClass: "text-gray-300 dark:text-gray-600",
        });
    }

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100/80 dark:border-gray-800 select-none">
            <div className="flex items-center justify-between mb-3 px-1">
                <button
                    type="button"
                    onClick={() => setViewDate(new Date(year, month - 1, 1))}
                    aria-label="Previous month"
                    className="text-xs px-1.5 py-0.5 rounded text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                    &lt;
                </button>
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-800 dark:text-gray-100">
                        {MONTHS[month]}
                    </span>
                    <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
                        {year}
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => setViewDate(new Date(year, month + 1, 1))}
                    aria-label="Next month"
                    className="text-xs px-1.5 py-0.5 rounded text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                    &gt;
                </button>
            </div>

            <div className="grid grid-cols-7 gap-y-1.5 text-center">
                {WEEKDAYS.map((day) => (
                    <div
                        key={day}
                        className="text-[10px] font-medium text-gray-500 dark:text-gray-400 pb-1"
                    >
                        {day}
                    </div>
                ))}
                {cells.map((cell, index) => (
                    <div key={index} className="flex items-center justify-center">
                        <span
                            className={`w-6 h-6 flex items-center justify-center rounded-full text-[11px] ${cell.cellClass}`}
                        >
                            {cell.day}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Calendar;
