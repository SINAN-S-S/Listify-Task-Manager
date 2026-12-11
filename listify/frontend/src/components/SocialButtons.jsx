import { toast } from "react-toastify";

const SocialButtons = () => {
    // show info toast for social buttons
    const handleClick = (provider) => {
        toast.info(`${provider} login is UI only. Please use email and password.`);
    };

    return (
        <div className="flex items-center justify-center gap-4 sm:gap-5">
            <button
                type="button"
                onClick={() => handleClick("Facebook")}
                aria-label="Continue with Facebook"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center hover:scale-105 transition-transform"
            >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.514c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                </svg>
            </button>
            <button
                type="button"
                onClick={() => handleClick("Google")}
                aria-label="Continue with Google"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center hover:scale-105 transition-transform"
            >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24">
                    <path
                        fill="#EA4335"
                        d="M12 5c1.617 0 3.063.556 4.205 1.646l3.153-3.153C17.454 1.69 14.965.7 12 .7 7.402.7 3.433 3.337 1.498 7.18l3.672 2.848C6.046 7.42 8.774 5 12 5z"
                    />
                    <path
                        fill="#4285F4"
                        d="M23.49 12.275c0-.85-.076-1.667-.218-2.455H12v4.645h6.437a5.503 5.503 0 01-2.387 3.61l3.672 2.848c2.148-1.981 3.768-4.902 3.768-8.648z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M5.17 14.272A7.136 7.136 0 014.79 12c0-.79.137-1.555.38-2.272L1.498 6.88A11.96 11.96 0 00.2 12c0 1.936.464 3.768 1.298 5.38l3.672-3.108z"
                    />
                    <path
                        fill="#34A853"
                        d="M12 23.3c3.24 0 5.956-1.074 7.942-2.907l-3.672-2.848c-1.074.72-2.448 1.145-4.27 1.145-3.226 0-5.954-2.42-6.83-5.672L1.498 15.866C3.433 19.709 7.402 23.3 12 23.3z"
                    />
                </svg>
            </button>
            <button
                type="button"
                onClick={() => handleClick("Apple")}
                aria-label="Continue with Apple"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center hover:scale-105 transition-transform"
            >
                <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-black dark:text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
            </button>
        </div>
    );
};

export default SocialButtons;
