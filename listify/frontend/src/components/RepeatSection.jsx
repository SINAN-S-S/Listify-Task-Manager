import { REPEAT_FREQUENCIES, WEEKDAYS } from "../utils/constants";

const RepeatSection = ({
    repeatEnabled,
    onToggleRepeat,
    frequency,
    onChangeFrequency,
    daysOfWeek,
    onToggleDay,
}) => {
    const activeIntervalLabel =
        REPEAT_FREQUENCIES.find((f) => f.value === frequency)?.intervalLabel || "Every week";

    return (
        <div className="flex flex-col gap-5">
            <div>
                <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Repeat</h2>
                <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-2">
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                        Set a cycle for your task
                    </span>
                    <button
                        type="button"
                        role="switch"
                        aria-checked={repeatEnabled}
                        aria-label="Toggle repeat cycle"
                        onClick={onToggleRepeat}
                        className={`w-10 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                            repeatEnabled
                                ? "bg-gray-900 dark:bg-[#1A73F0] justify-end"
                                : "bg-gray-300 dark:bg-gray-700 justify-start"
                        }`}
                    >
                        <span className="w-4 h-4 rounded-full bg-white shadow-sm block" />
                    </button>
                </div>
            </div>

            <div
                className={`grid grid-cols-3 bg-[#EFECE8] dark:bg-gray-800 rounded-full p-1 transition-opacity ${
                    repeatEnabled ? "opacity-100" : "opacity-50 pointer-events-none"
                }`}
            >
                {REPEAT_FREQUENCIES.map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        onClick={() => onChangeFrequency(item.value)}
                        className={`py-1.5 rounded-full text-xs font-medium transition-all ${
                            frequency === item.value
                                ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                                : "text-gray-600 dark:text-gray-400"
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div
                className={`flex flex-wrap items-center gap-2 transition-opacity ${
                    repeatEnabled && frequency === "weekly"
                        ? "opacity-100"
                        : "opacity-40 pointer-events-none"
                }`}
            >
                {WEEKDAYS.map((day) => {
                    const selected = daysOfWeek.includes(day);

                    return (
                        <button
                            key={day}
                            type="button"
                            onClick={() => onToggleDay(day)}
                            className={`w-8 h-8 rounded-full text-[11px] font-medium flex items-center justify-center transition-colors ${
                                selected
                                    ? "bg-[#E5E3DF] dark:bg-[#1A73F0] text-gray-900 dark:text-white font-semibold"
                                    : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                            }`}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-2 text-xs">
                <span className="text-gray-600 dark:text-gray-400">Repeat</span>
                <span className="text-gray-800 dark:text-gray-200 font-medium">
                    {repeatEnabled ? `${activeIntervalLabel} >` : "Off"}
                </span>
            </div>
        </div>
    );
};

export default RepeatSection;
