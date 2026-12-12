import { useState, useEffect } from "react";

import { WEEKDAYS, toDateKey } from "../utils/constants";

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

const Calendar = ({ selectedDate = "", onSelectDate }) => {
    const today = new Date();
    const todayKey = toDateKey(today);
    const [viewDate, setViewDate] = useState(
        () => new Date(today.getFullYear(), today.getMonth(), 1),
    );
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    // jump calendar view when a date outside the current month is chosen
    useEffect(() => {
        if (!selectedDate) {
            return;
        }

        const [y, m] = selectedDate.split("-").map(Number);

        if (y && m) {
            setViewDate((prev) =>
                prev.getFullYear() === y && prev.getMonth() === m - 1
                    ? prev
                    : new Date(y, m - 1, 1),
            );
        }
    }, [selectedDate]);

    // convert sunday=0..saturday=6 to monday=0..sunday=6
    const leadingDays = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const cells = [];

    const addCell = (cellYear, cellMonth, day, inCurrentMonth) => {
        const cellDate = new Date(cellYear, cellMonth, day);
        const dateKey = toDateKey(cellDate);
        const isToday = dateKey === todayKey;
        const isSelected = selectedDate === dateKey;

        let cellClass = inCurrentMonth
            ? "text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-100 dark:hover:bg-gray-800"
            : "text-gray-300 dark:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800";

        if (isToday && !isSelected) {
            cellClass = "bg-[#B9F6CA] text-gray-900 font-semibold";
        } else if (isSelected) {
            cellClass = isToday
                ? "bg-[#1A73F0] text-white font-semibold ring-2 ring-[#B9F6CA]"
                : "bg-[#1A73F0] text-white font-semibold";
        }

        cells.push({
            day,
            dateKey,
            targetMonth: new Date(cellDate.getFullYear(), cellDate.getMonth(), 1),
            inCurrentMonth,
            isSelected,
            cellClass,
        });
    };

    for (let i = leadingDays - 1; i >= 0; i--) {
        addCell(year, month - 1, daysInPrevMonth - i, false);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        addCell(year, month, d, true);
    }

    const remaining = (7 - (cells.length % 7)) % 7;

    for (let d = 1; d <= remaining; d++) {
        addCell(year, month + 1, d, false);
    }

    // select clicked calendar day
    const handleDayClick = (cell) => {
        if (!cell.inCurrentMonth) {
            setViewDate(cell.targetMonth);
        }

        if (onSelectDate) {
            onSelectDate(cell.dateKey);
        }
    };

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
                {cells.map((cell) => (
                    <div key={cell.dateKey} className="flex items-center justify-center">
                        <button
                            type="button"
                            onClick={() => handleDayClick(cell)}
                            aria-label={`Select ${cell.dateKey}`}
                            aria-pressed={cell.isSelected}
                            className={`w-6 h-6 flex items-center justify-center rounded-full text-[11px] transition-colors cursor-pointer ${cell.cellClass}`}
                        >
                            {cell.day}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Calendar;
