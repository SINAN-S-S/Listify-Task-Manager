import { useState } from "react";

import Logo from "./Logo";
import { useTheme } from "../context/ThemeContext";

const AuthHeader = () => {
    const { isDark, toggleTheme } = useTheme();
    const [infoModal, setInfoModal] = useState(null);

    return (
        <>
            <header className="relative z-20 w-full bg-white dark:bg-gray-950 border border-[#CED3D7] dark:border-gray-800 px-3 sm:px-8 lg:px-14 h-14 sm:h-[60px] flex items-center justify-between">
                <Logo to="/login" large />
                <nav className="flex items-center gap-2.5 sm:gap-8 lg:gap-12 text-xs sm:text-[14px] text-black dark:text-gray-200 font-normal">
                    <button
                        type="button"
                        onClick={() => setInfoModal("about")}
                        className="hover:text-[#1877F2] transition-colors whitespace-nowrap"
                    >
                        About us
                    </button>
                    <button
                        type="button"
                        onClick={() => setInfoModal("contacts")}
                        className="hover:text-[#1877F2] transition-colors whitespace-nowrap"
                    >
                        Contacts
                    </button>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle dark mode"
                        className="p-1.5 rounded-full text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        {isDark ? (
                            <svg
                                className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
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
                            <svg
                                className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
                            </svg>
                        )}
                    </button>
                </nav>
            </header>

            {infoModal && (
                <div
                    className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
                    onClick={() => setInfoModal(null)}
                >
                    <div
                        className="bg-white dark:bg-gray-900 rounded-2xl max-w-sm w-full p-6 shadow-xl border border-gray-100 dark:border-gray-800"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-semibold text-[#1877F2] mb-2">
                            {infoModal === "about" ? "About Listify" : "Contacts"}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                            {infoModal === "about"
                                ? "Listify helps you organize daily routines, study goals, and everyday tasks in a clean workspace."
                                : "Need help with Listify? Reach out to support@listify.app."}
                        </p>
                        <button
                            type="button"
                            onClick={() => setInfoModal(null)}
                            className="px-4 py-2 text-sm font-medium rounded-xl bg-[#1877F2] text-white hover:bg-blue-600"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default AuthHeader;
