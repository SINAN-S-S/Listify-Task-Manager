import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { toDateKey } from "../utils/constants";

const Header = ({ onMenuClick, refreshTrigger }) => {
    const { user, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [loadingNotifs, setLoadingNotifs] = useState(false);

    const dropdownRef = useRef(null);
    const notifRef = useRef(null);

    // load pending tasks and tag them as overdue, due today, or upcoming
    const fetchNotifications = async () => {
        setLoadingNotifs(true);

        try {
            const res = await api.get("/tasks");
            const todayKey = toDateKey(new Date());
            const items = [];

            for (const task of res.data.tasks || []) {
                if (task.status === "done" || !task.dueDate) {
                    continue;
                }

                const due = new Date(task.dueDate);

                if (isNaN(due.getTime())) {
                    continue;
                }

                const dateKey = toDateKey(due);
                let label = "Upcoming";
                let badgeClass =
                    "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300";

                if (dateKey < todayKey) {
                    label = "Overdue";
                    badgeClass = "bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300";
                } else if (dateKey === todayKey) {
                    label = "Due Today";
                    badgeClass =
                        "bg-blue-100 text-[#1A73F0] dark:bg-blue-950/60 dark:text-blue-300";
                }

                items.push({
                    id: task._id,
                    title: task.title,
                    emoji: task.emoji || "📖",
                    dateKey,
                    dateText: due.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
                    label,
                    badgeClass,
                });
            }

            items.sort((a, b) => a.dateKey.localeCompare(b.dateKey));
            setNotifications(items);
        } catch {
            // keep previous list if background refresh fails
        } finally {
            setLoadingNotifs(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, [refreshTrigger]);

    useEffect(() => {
        // close dropdowns when clicking outside or pressing Escape
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setMenuOpen(false);
            }

            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setNotifOpen(false);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
                setNotifOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    // toggle notification dropdown
    const handleToggleNotifs = () => {
        const nextOpen = !notifOpen;
        setNotifOpen(nextOpen);
        setMenuOpen(false);

        if (nextOpen) {
            fetchNotifications();
        }
    };

    const nameParts = (user?.name || "U").trim().split(" ");
    let initials = nameParts[0][0] || "U";

    if (nameParts.length > 1 && nameParts[1]) {
        initials += nameParts[1][0];
    }

    initials = initials.toUpperCase();

    return (
        <header className="sticky top-0 z-30 w-full bg-white dark:bg-gray-950 border-b border-gray-100 lg:border-b-0 dark:border-gray-800 px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Toggle sidebar"
                    className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>
                <Logo to="/" />
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle dark mode"
                    className="p-2 rounded-full text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    {isDark ? (
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <circle cx="12" cy="12" r="4" />
                            <path
                                strokeLinecap="round"
                                d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
                            />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
                        </svg>
                    )}
                </button>

                <div className="relative" ref={notifRef}>
                    <button
                        type="button"
                        onClick={handleToggleNotifs}
                        title="Notifications"
                        aria-label="Notifications"
                        aria-expanded={notifOpen}
                        className="relative p-2 rounded-full text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2a7 7 0 00-7 7v4.29l-1.71 1.7A1 1 0 004 17h16a1 1 0 00.71-1.71L19 13.29V9a7 7 0 00-7-7zm0 20a2.5 2.5 0 002.45-2h-4.9A2.5 2.5 0 0012 22z" />
                        </svg>
                        {notifications.length > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#1A73F0]" />
                        )}
                    </button>

                    {notifOpen && (
                        <div className="absolute -right-12 sm:right-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 max-w-80 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-3 z-50">
                            <div className="flex items-center justify-between px-2 pb-2 border-b border-gray-100 dark:border-gray-800">
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                    Notifications
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {notifications.length} pending
                                </span>
                            </div>

                            {loadingNotifs && notifications.length === 0 ? (
                                <p className="text-xs text-gray-500 dark:text-gray-400 text-center py-6">
                                    Loading notifications...
                                </p>
                            ) : notifications.length === 0 ? (
                                <div className="text-center py-6 px-3">
                                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                                        All caught up!
                                    </p>
                                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                                        No upcoming or overdue tasks.
                                    </p>
                                </div>
                            ) : (
                                <div className="mt-2 max-h-64 overflow-y-auto flex flex-col gap-1">
                                    {notifications.map((item) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => {
                                                setNotifOpen(false);
                                                navigate(`/?date=${item.dateKey}`);
                                            }}
                                            className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#F8F9FB] dark:hover:bg-gray-800 transition-colors flex items-start gap-2.5"
                                        >
                                            <span className="text-base leading-none mt-0.5">
                                                {item.emoji}
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-xs font-medium text-gray-900 dark:text-white truncate">
                                                    {item.title}
                                                </p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span
                                                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${item.badgeClass}`}
                                                    >
                                                        {item.label}
                                                    </span>
                                                    <span className="text-[11px] text-gray-500 dark:text-gray-400">
                                                        {item.dateText}
                                                    </span>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => {
                            setMenuOpen((prev) => !prev);
                            setNotifOpen(false);
                        }}
                        aria-label="User menu"
                        className="w-9 h-9 rounded-full bg-[#1A73F0] text-white text-xs font-semibold flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
                    >
                        {initials}
                    </button>

                    {menuOpen && (
                        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-3 z-50">
                            <div className="px-2 py-2 border-b border-gray-100 dark:border-gray-800">
                                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                    {user?.name}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {user?.email}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setMenuOpen(false);
                                    logout();
                                }}
                                className="w-full mt-2 px-3 py-2 text-left text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
