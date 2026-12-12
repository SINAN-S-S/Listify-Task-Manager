import { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../api/axios";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TaskForm from "../components/TaskForm";

const TaskFormPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const isEditing = Boolean(id);
    const passedCounts = location.state?.counts;
    const passedDate = location.state?.selectedDate || "";

    const [initialTask, setInitialTask] = useState(null);
    const [counts, setCounts] = useState(
        () => passedCounts || { total: 0, dailyRoutine: 0, study: 0, tags: {} },
    );
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        // load sidebar counts if not passed from dashboard, plus task when editing
        const loadData = async () => {
            try {
                if (!passedCounts) {
                    const listRes = await api.get("/tasks");

                    if (listRes.data.counts) {
                        setCounts(listRes.data.counts);
                    }
                }

                if (isEditing) {
                    const taskRes = await api.get(`/tasks/${id}`);
                    setInitialTask(taskRes.data.task);
                }
            } catch (err) {
                toast.error(err.response?.data?.message || "Could not load task");

                if (isEditing) {
                    navigate("/", { replace: true });
                }
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id, isEditing, navigate, passedCounts]);

    // navigate back to selected list
    const handleSelectList = (listName) => {
        navigate(listName === "Today" ? "/" : `/?list=${encodeURIComponent(listName)}`);
    };

    // save new or edited task
    const handleSubmit = async (payload) => {
        setSaving(true);

        try {
            if (isEditing) {
                await api.put(`/tasks/${id}`, payload);
                toast.success("Task updated successfully");
                navigate("/");
            } else {
                const body = passedDate
                    ? { ...payload, dueDate: new Date(`${passedDate}T12:00:00`).toISOString() }
                    : payload;
                await api.post("/tasks", body);
                toast.success("Task created successfully");
                navigate(passedDate ? `/?date=${passedDate}` : "/");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to save task");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 flex flex-col">
            <Header onMenuClick={() => setSidebarOpen((prev) => !prev)} />

            <div className="flex flex-1 min-h-[calc(100vh-4rem)]">
                <Sidebar
                    activeList="Today"
                    onSelectList={handleSelectList}
                    selectedDate={passedDate}
                    onSelectDate={(dateStr) => navigate(`/?date=${dateStr}`)}
                    counts={counts}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <main className="flex-1 px-4 sm:px-8 py-6 min-w-0">
                    {loading ? (
                        <div className="flex justify-center py-16">
                            <div className="w-8 h-8 border-4 border-[#1A73F0] border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : (
                        <TaskForm
                            key={initialTask?._id || "new"}
                            initialData={initialTask}
                            availableTags={Object.keys(counts.tags || {})}
                            onSubmit={handleSubmit}
                            onCancel={() => navigate("/")}
                            loading={saving}
                        />
                    )}
                </main>
            </div>
        </div>
    );
};

export default TaskFormPage;
