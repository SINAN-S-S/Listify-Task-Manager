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

            <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-3 sm:py-4">
                <div className="w-full max-w-[440px] sm:max-w-[560px] lg:max-w-[680px] xl:max-w-[740px] lg:min-h-[590px] xl:min-h-[630px] rounded-[24px] sm:rounded-[38px] lg:rounded-[48px] bg-[#F8F9FA]/80 dark:bg-gray-900/85 shadow-[0_4px_4px_rgba(0,0,0,0.30)] px-5 sm:px-12 py-7 sm:py-9 lg:py-10 flex flex-col items-center justify-center">
                    <h1 className="text-[20px] sm:text-[22px] lg:text-[24px] font-bold leading-tight text-[#1877F2] text-center">
                        Register
                    </h1>
                    <p className="w-full max-w-[290px] sm:max-w-[320px] text-[13px] sm:text-[15px] lg:text-[16px] font-light leading-snug tracking-[0.11px] text-[#1D2220] dark:text-gray-300 text-center mt-2 sm:mt-3">
                        Welcome ! Sign in using your social account or email to continue us
                    </p>

                    <div className="mt-5 sm:mt-6 lg:mt-7">
                        <SocialButtons />
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="w-full max-w-[360px] sm:max-w-[390px] lg:max-w-[410px] mx-auto flex flex-col gap-3 sm:gap-3.5 lg:gap-4 mt-5 sm:mt-7 lg:mt-8"
                    >
                        <div className="min-h-[48px] sm:min-h-[52px] lg:min-h-[56px] bg-[#FDFDFD] dark:bg-gray-800 rounded-[10px] sm:rounded-[12px] px-4 sm:px-5 py-2 flex flex-col justify-center">
                            <input
                                id="register-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Name"
                                autoComplete="name"
                                className="w-full bg-transparent text-sm lg:text-[15px] text-[#1E1C1C]/80 dark:text-gray-100 placeholder-[#1E1C1C]/80 dark:placeholder-gray-400 border-b-[0.54px] border-black/60 dark:border-gray-600 pb-1.5 focus:outline-none focus:border-[#1877F2]"
                            />
                            {errors.name && (
                                <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                            )}
                        </div>

                        <div className="min-h-[48px] sm:min-h-[52px] lg:min-h-[56px] bg-[#FDFDFD] dark:bg-gray-800 rounded-[10px] sm:rounded-[12px] px-4 sm:px-5 py-2 flex flex-col justify-center">
                            <input
                                id="register-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email"
                                autoComplete="email"
                                className="w-full bg-transparent text-sm lg:text-[15px] text-[#1E1C1C]/80 dark:text-gray-100 placeholder-[#1E1C1C]/80 dark:placeholder-gray-400 border-b-[0.54px] border-black/60 dark:border-gray-600 pb-1.5 focus:outline-none focus:border-[#1877F2]"
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div className="min-h-[48px] sm:min-h-[52px] lg:min-h-[56px] bg-[#FDFDFD] dark:bg-gray-800 rounded-[10px] sm:rounded-[12px] px-4 sm:px-5 py-2 flex flex-col justify-center">
                            <input
                                id="register-password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                autoComplete="new-password"
                                className="w-full bg-transparent text-sm lg:text-[15px] text-[#1E1C1C]/80 dark:text-gray-100 placeholder-[#1E1C1C]/80 dark:placeholder-gray-400 border-b-[0.54px] border-black/60 dark:border-gray-600 pb-1.5 focus:outline-none focus:border-[#1877F2]"
                            />
                            {errors.password && (
                                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                            )}
                        </div>

                        <div className="mt-4 sm:mt-7 lg:mt-9 flex justify-center">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-[164px] h-[46px] sm:w-[200px] sm:h-[54px] lg:w-[216px] lg:h-[58px] rounded-[11px] sm:rounded-[13px] bg-[#F8F9FA] dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 text-black dark:text-white text-[17px] sm:text-[21px] lg:text-[23px] font-medium shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-all disabled:opacity-60"
                            >
                                {loading ? "Creating..." : "Register"}
                            </button>
                        </div>
                    </form>

                    <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-5 sm:mt-6">
                        Already have an account?{" "}
                        <Link to="/login" className="text-[#1877F2] font-semibold hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    );
};

export default Register;
