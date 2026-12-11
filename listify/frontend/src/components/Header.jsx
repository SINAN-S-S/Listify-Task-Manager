import { useState, useRef, useEffect } from "react";

import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Header = ({ onMenuClick }) => {
    const { user, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        // close user menu when clicking outside
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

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

                <span
                    title="Notifications"
                    aria-label="Notifications"
                    className="p-2 rounded-full text-gray-700 dark:text-gray-200"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2a7 7 0 00-7 7v4.29l-1.71 1.7A1 1 0 004 17h16a1 1 0 00.71-1.71L19 13.29V9a7 7 0 00-7-7zm0 20a2.5 2.5 0 002.45-2h-4.9A2.5 2.5 0 0012 22z" />
                    </svg>
                </span>

                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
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
