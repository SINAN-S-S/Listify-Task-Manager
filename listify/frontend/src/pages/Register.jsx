import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import AuthHeader from "../components/AuthHeader";
import WaveBackground from "../components/WaveBackground";
import SocialButtons from "../components/SocialButtons";
import { useAuth } from "../context/AuthContext";
import { EMAIL_REGEX } from "../utils/constants";

const Register = () => {
    const { register, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    // update form input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    // validate input
    const validate = () => {
        const nextErrors = {};

        if (formData.name.trim().length < 2) {
            nextErrors.name = "Name must be at least 2 characters";
        }

        if (!EMAIL_REGEX.test(formData.email.trim())) {
            nextErrors.email = "Please enter a valid email address";
        }

        if (formData.password.length < 6) {
            nextErrors.password = "Password must be at least 6 characters";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    // submit register form
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        setLoading(true);

        try {
            await register({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
            });
            navigate("/", { replace: true });
        } catch (error) {
            const message =
                error.response?.data?.message || "Registration failed. Please try again.";
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 flex flex-col relative overflow-x-hidden">
            <AuthHeader />
            <WaveBackground />

            <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-[580px] rounded-[40px] bg-[#F8F9FB]/85 dark:bg-gray-900/90 backdrop-blur-sm shadow-[0_10px_35px_rgba(0,0,0,0.06)] border border-white/60 dark:border-gray-800 px-6 sm:px-14 py-10 sm:py-12">
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1A73F0] text-center">
                        Register
                    </h1>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 text-center mt-2 max-w-xs mx-auto leading-relaxed">
                        Welcome ! Sign in using your social account or email to continue us
                    </p>

                    <SocialButtons />

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="max-w-xs mx-auto flex flex-col gap-4 mt-4"
                    >
                        <div className="bg-white dark:bg-gray-800 rounded-xl px-4 pt-3 pb-2 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Name"
                                autoComplete="name"
                                className="w-full bg-transparent text-sm text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border-b border-gray-300 dark:border-gray-600 pb-1.5 focus:outline-none focus:border-[#1A73F0]"
                            />
                            {errors.name && (
                                <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                            )}
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-xl px-4 pt-3 pb-2 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email"
                                autoComplete="email"
                                className="w-full bg-transparent text-sm text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border-b border-gray-300 dark:border-gray-600 pb-1.5 focus:outline-none focus:border-[#1A73F0]"
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-xl px-4 pt-3 pb-2 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                autoComplete="new-password"
                                className="w-full bg-transparent text-sm text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border-b border-gray-300 dark:border-gray-600 pb-1.5 focus:outline-none focus:border-[#1A73F0]"
                            />
                            {errors.password && (
                                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                            )}
                        </div>

                        <div className="pt-4 flex justify-center">
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-14 py-2.5 rounded-xl bg-[#F8F9FB] dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 text-gray-900 dark:text-white text-sm font-semibold shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-gray-100 dark:border-gray-700 transition-all disabled:opacity-60"
                            >
                                {loading ? "Creating..." : "Register"}
                            </button>
                        </div>
                    </form>

                    <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-6">
                        Already have an account?{" "}
                        <Link to="/login" className="text-[#1A73F0] font-semibold hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    );
};

export default Register;
