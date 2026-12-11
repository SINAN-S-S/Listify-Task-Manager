import { Link } from "react-router-dom";

import AuthHeader from "../components/AuthHeader";
import WaveBackground from "../components/WaveBackground";
import { useAuth } from "../context/AuthContext";

const NotFound = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 flex flex-col relative overflow-hidden">
            <AuthHeader />
            <WaveBackground />

            <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md rounded-[40px] bg-[#F8F9FB]/85 dark:bg-gray-900/90 backdrop-blur-sm shadow-[0_10px_35px_rgba(0,0,0,0.06)] border border-white/60 dark:border-gray-800 px-8 py-12 text-center">
                    <p className="text-6xl font-bold text-[#1A73F0]">404</p>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white mt-3">
                        Page Not Found
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        The page you are looking for does not exist or was moved.
                    </p>
                    <Link
                        to={isAuthenticated ? "/" : "/login"}
                        className="inline-block mt-6 px-8 py-2.5 rounded-xl bg-[#1A73F0] text-white text-sm font-semibold shadow-sm hover:bg-blue-600 transition-colors"
                    >
                        {isAuthenticated ? "Back to Dashboard" : "Go to Login"}
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default NotFound;
