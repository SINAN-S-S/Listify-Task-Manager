import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TaskFormPage from "./pages/TaskFormPage";
import NotFound from "./pages/NotFound";

const AppRoutes = () => {
    const { isDark } = useTheme();

    return (
        <>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/tasks/new"
                    element={
                        <ProtectedRoute>
                            <TaskFormPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/tasks/:id/edit"
                    element={
                        <ProtectedRoute>
                            <TaskFormPage />
                        </ProtectedRoute>
                    }
                />
                <Route path="*" element={<NotFound />} />
            </Routes>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme={isDark ? "dark" : "light"}
            />
        </>
    );
};

const App = () => (
    <ThemeProvider>
        <AuthProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AuthProvider>
    </ThemeProvider>
);

export default App;
