import { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../api/axios";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import TaskFilters from "../components/TaskFilters";
import DeleteModal from "../components/DeleteModal";
import { useDebounce } from "../hooks/useDebounce";

const Dashboard = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeList = searchParams.get("list") || "Today";
    const selectedDate = searchParams.get("date") || "";
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const debouncedSearch = useDebounce(searchQuery, 300);

    const [tasks, setTasks] = useState([]);
    const [counts, setCounts] = useState({ total: 0, dailyRoutine: 0, study: 0, tags: {} });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const hasLoaded = useRef(false);
    const latestRequest = useRef(0);

    // load tasks from api and ignore stale responses
    const fetchTasks = async () => {
        const requestId = ++latestRequest.current;

        if (!hasLoaded.current) {
            setLoading(true);
        }

        setError("");

        try {
            const params = {};

            if (debouncedSearch.trim()) {
                params.search = debouncedSearch.trim();
            }

            if (statusFilter !== "all") {
                params.status = statusFilter;
            }

            if (activeList !== "Today") {
                params.tag = activeList;
            }

            if (selectedDate) {
                params.date = selectedDate;
                params.tzOffset = new Date().getTimezoneOffset();
            }

            const res = await api.get("/tasks", { params });

            if (requestId !== latestRequest.current) {
                return;
            }

            hasLoaded.current = true;
            setTasks(res.data.tasks || []);

            if (res.data.counts) {
                setCounts(res.data.counts);
            }
        } catch (err) {
            if (requestId !== latestRequest.current) {
                return;
            }

            const message = err.response?.data?.message || "Failed to load tasks";
            setError(message);
            toast.error(message);
        } finally {
            if (requestId === latestRequest.current) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [debouncedSearch, statusFilter, activeList, selectedDate]);

    // switch sidebar list
    const handleSelectList = (listName) => {
        if (listName === "Today") {
            setSearchParams({});

            return;
        }

        const next = { list: listName };

        if (selectedDate) {
            next.date = selectedDate;
        }

        setSearchParams(next);
    };

    // select or toggle calendar date
    const handleSelectDate = (dateStr) => {
        const next = {};

        if (activeList !== "Today") {
            next.list = activeList;
        }

        if (dateStr !== selectedDate) {
            next.date = dateStr;
        }

        setSearchParams(next);
    };

    // update task status
    const updateStatus = async (task, nextStatus, message) => {
        try {
            await api.put(`/tasks/${task._id}`, { status: nextStatus });
            toast.success(message);
            fetchTasks();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update task");
        }
    };

    // delete selected task
    const confirmDelete = async () => {
        if (!taskToDelete) {
            return;
        }

        setDeleting(true);

        try {
            await api.delete(`/tasks/${taskToDelete._id}`);
            toast.success("Task deleted");
            setTaskToDelete(null);
            fetchTasks();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete task");
        } finally {
            setDeleting(false);
        }
    };

    const hasFilter =
        searchQuery || statusFilter !== "all" || activeList !== "Today" || Boolean(selectedDate);
    const formattedDate = selectedDate
        ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
          })
        : "";
    const emptyHint = hasFilter
        ? "Try clearing your search or filters, or create a new task."
        : "Click the + button at the bottom right to create your first task.";

    let taskContent;

    if (loading) {
        taskContent = (
            <div className="flex justify-center py-16">
                <div className="w-8 h-8 border-4 border-[#1A73F0] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    } else if (error) {
        taskContent = (
            <div className="bg-[#F8F9FB] dark:bg-gray-900 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-800">
                <p className="text-sm text-red-600 dark:text-red-400 mb-3">{error}</p>
                <button
                    type="button"
                    onClick={fetchTasks}
                    className="px-4 py-2 rounded-xl bg-[#1A73F0] text-white text-xs font-semibold hover:bg-blue-600"
                >
                    Try Again
                </button>
            </div>
        );
    } else if (tasks.length === 0) {
        taskContent = (
            <div className="bg-[#F8F9FB] dark:bg-gray-900 rounded-2xl p-10 text-center border border-gray-100 dark:border-gray-800">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    No tasks found
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{emptyHint}</p>
            </div>
        );
    } else {
        taskContent = (
            <div className="flex flex-col gap-3">
                {tasks.map((task) => (
                    <TaskCard
                        key={task._id}
                        task={task}
                        onToggleDone={(t) => {
                            const next = t.status === "done" ? "todo" : "done";
                            const msg = next === "done" ? "Task completed!" : "Task reopened";
                            updateStatus(t, next, msg);
                        }}
                        onStatusChange={(t, next) => updateStatus(t, next, "Task status updated")}
                        onEdit={(taskId) => navigate(`/tasks/${taskId}/edit`, { state: { counts } })}
                        onDelete={(t) => setTaskToDelete(t)}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 flex flex-col">
            <Header onMenuClick={() => setSidebarOpen((prev) => !prev)} refreshTrigger={tasks} />

            <div className="flex flex-1 min-h-[calc(100vh-4rem)]">
                <Sidebar
                    activeList={activeList}
                    onSelectList={handleSelectList}
                    selectedDate={selectedDate}
                    onSelectDate={handleSelectDate}
                    counts={counts}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <main className="flex-1 px-4 sm:px-8 py-6 pb-24 relative min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {activeList}
                            </h1>
                            {formattedDate && (
                                <button
                                    type="button"
                                    onClick={() => handleSelectDate(selectedDate)}
                                    aria-label="Clear selected date"
                                    title="Clear date filter"
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 dark:bg-blue-950/50 text-[#1A73F0] dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                                >
                                    <span>{formattedDate}</span>
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            )}
                        </div>
                        <TaskFilters
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                            statusFilter={statusFilter}
                            onStatusChange={setStatusFilter}
                        />
                    </div>

                    {taskContent}

                    <button
                        type="button"
                        onClick={() => navigate("/tasks/new", { state: { counts, selectedDate } })}
                        aria-label="Add new task"
                        title="New Task"
                        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-12 h-12 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-[0_4px_16px_rgba(0,0,0,0.14)] hover:scale-105 transition-transform flex items-center justify-center border border-gray-100 dark:border-gray-700"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 5v14M5 12h14"
                            />
                        </svg>
                    </button>
                </main>
            </div>

            <DeleteModal
                task={taskToDelete}
                loading={deleting}
                onCancel={() => setTaskToDelete(null)}
                onConfirm={confirmDelete}
            />
        </div>
    );
};

export default Dashboard;
