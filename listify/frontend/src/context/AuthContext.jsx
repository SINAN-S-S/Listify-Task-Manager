import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

import api from "../api/axios";

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem("listify_user");

            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });
    const [token, setToken] = useState(() => localStorage.getItem("listify_token"));
    const [loading, setLoading] = useState(Boolean(localStorage.getItem("listify_token")));

    // clear saved session
    const clearSession = () => {
        localStorage.removeItem("listify_token");
        localStorage.removeItem("listify_user");
        setToken(null);
        setUser(null);
    };

    useEffect(() => {
        // verify saved token on refresh
        const verifySession = async () => {
            if (!localStorage.getItem("listify_token")) {
                setLoading(false);

                return;
            }

            try {
                const res = await api.get("/auth/me");
                setUser(res.data.user);
                localStorage.setItem("listify_user", JSON.stringify(res.data.user));
            } catch {
                clearSession();
            } finally {
                setLoading(false);
            }
        };

        verifySession();
    }, []);

    // save token and user
    const saveSession = (newToken, userData) => {
        localStorage.setItem("listify_token", newToken);
        localStorage.setItem("listify_user", JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
    };

    // sign in user
    const login = async (credentials) => {
        const res = await api.post("/auth/login", credentials);
        saveSession(res.data.token, res.data.user);
        toast.success("Welcome back!");

        return res.data;
    };

    // register new user
    const register = async (formData) => {
        const res = await api.post("/auth/register", formData);
        saveSession(res.data.token, res.data.user);
        toast.success("Account created successfully!");

        return res.data;
    };

    // log out user
    const logout = () => {
        clearSession();
        toast.info("Logged out successfully");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: Boolean(token && user),
                loading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };
