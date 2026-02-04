
const TaskItem = ({ task, onDelete, onEdit }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4 flex justify-between items-start">
            <div>
                <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
                <p className="text-gray-600 mt-1">{task.description}</p>
                <div className={`mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {task.status}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                    {new Date(task.createdAt).toLocaleDateString()}
                </p>
            </div>
            <div className="flex space-x-2">
                <button
                    onClick={() => onEdit(task)}
                    className="p-2 text-gray-400 hover:text-indigo-600"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(task._id)}
                    className="p-2 text-gray-400 hover:text-red-600"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskItem;
