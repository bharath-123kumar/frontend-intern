import { useState, useEffect, useContext } from 'react';
import Navbar from '../components/Navbar';
import AuthContext from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import api from '../services/api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [currentTask, setCurrentTask] = useState(null);
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch tasks');
            setLoading(false);
        }
    };

    const addTask = async (task) => {
        try {
            const res = await api.post('/tasks', task);
            setTasks([...tasks, res.data]);
        } catch (err) {
            console.error(err);
            setError('Failed to add task');
        }
    };

    const updateTask = async (updatedTask) => {
        try {
            const res = await api.put(`/tasks/${updatedTask._id}`, updatedTask);
            setTasks(tasks.map((task) => (task._id === updatedTask._id ? res.data : task)));
            setCurrentTask(null);
        } catch (err) {
            console.error(err);
            setError('Failed to update task');
        }
    };

    const deleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await api.delete(`/tasks/${id}`);
                setTasks(tasks.filter((task) => task._id !== id));
            } catch (err) {
                console.error(err);
                setError('Failed to delete task');
            }
        }
    };

    const filteredTasks = tasks.filter(task => {
        const matchesFilter = filter === 'all' || task.status === filter;
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
            (task.description && task.description.toLowerCase().includes(search.toLowerCase()));
        return matchesFilter && matchesSearch;
    });

    if (loading) return <div className="text-center mt-20">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Welcome, {user && user.name}</h1>
                </div>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{error}</span>
                        <span className="absolute top-0 bottom-0 right-0 px-4 py-3" onClick={() => setError(null)}>
                            <svg className="fill-current h-6 w-6 text-red-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" /></svg>
                        </span>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Task Form Column */}
                    <div className="md:col-span-1">
                        <TaskForm
                            onAdd={addTask}
                            currentTask={currentTask}
                            onUpdate={updateTask}
                            clearCurrent={() => setCurrentTask(null)}
                        />
                    </div>

                    {/* Task List Column */}
                    <div className="md:col-span-2">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                                <h2 className="text-xl font-bold text-gray-800">Your Tasks</h2>
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <input
                                        type="text"
                                        placeholder="Search tasks..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="border rounded px-3 py-1 text-sm w-full sm:w-48"
                                    />
                                    <select
                                        value={filter}
                                        onChange={(e) => setFilter(e.target.value)}
                                        className="border rounded px-3 py-1 text-sm text-gray-600"
                                    >
                                        <option value="all">All</option>
                                        <option value="pending">Pending</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>
                            </div>

                            {tasks.length === 0 ? (
                                <p className="text-gray-500">No tasks found. Start by adding one!</p>
                            ) : filteredTasks.length === 0 ? (
                                <p className="text-gray-500">No tasks match filter.</p>
                            ) : (
                                <div className="space-y-4">
                                    {filteredTasks.map((task) => (
                                        <TaskItem
                                            key={task._id}
                                            task={task}
                                            onDelete={deleteTask}
                                            onEdit={setCurrentTask}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
