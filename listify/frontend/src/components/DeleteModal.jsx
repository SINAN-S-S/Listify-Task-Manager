const DeleteModal = ({ task, loading, onCancel, onConfirm }) => {
    if (!task) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
            onClick={() => !loading && onCancel()}
        >
            <div
                className="bg-white dark:bg-gray-900 rounded-2xl max-w-sm w-full p-6 shadow-xl border border-gray-100 dark:border-gray-800"
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Delete Task</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                    Are you sure you want to permanently delete &quot;{task.title}&quot;?
                </p>
                <div className="flex justify-end gap-2.5 mt-5">
                    <button
                        type="button"
                        disabled={loading}
                        onClick={onCancel}
                        className="px-4 py-2 rounded-xl text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        disabled={loading}
                        onClick={onConfirm}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60"
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteModal;
