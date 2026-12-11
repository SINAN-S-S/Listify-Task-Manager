import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    headers: { "Content-Type": "application/json" },
});

// attach jwt token to outgoing requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("listify_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// handle expired or invalid tokens
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isLogin = error.config?.url?.includes("/auth/login");
        const isRegister = error.config?.url?.includes("/auth/register");

        if (error.response?.status === 401 && !isLogin && !isRegister) {
            localStorage.removeItem("listify_token");
            localStorage.removeItem("listify_user");

            const path = window.location.pathname;

            if (path !== "/login" && path !== "/register") {
                window.location.href = "/login";
            }
        }

        return Promise.reject(error);
    },
);

export default api;
