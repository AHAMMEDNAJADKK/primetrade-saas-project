import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/Authcontext";

const Dashboard = () => {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
      setFilteredTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create Task
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title) return;

    try {
      await api.post("/tasks", form);
      setForm({ title: "", description: "" });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Task
  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // Search + Filter
  useEffect(() => {
    let updated = [...tasks];

    if (search) {
      updated = updated.filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filter !== "all") {
      updated = updated.filter((task) => task.status === filter);
    }

    setFilteredTasks(updated);
  }, [search, filter, tasks]);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-1">
          Welcome back, {user?.name}
        </h2>
        <p className="text-gray-500">
          Manage your tasks efficiently and stay productive 🚀
        </p>
      </div>

      {/* Create Task Card */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 rounded-2xl text-white mb-8 shadow-xl">
        <h3 className="text-xl font-semibold mb-4">
          Create New Task
        </h3>

        <form onSubmit={handleCreate} className="space-y-4">
          <input
            type="text"
            placeholder="Task title"
            value={form.title}
            required
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            className="w-full p-3 rounded-lg text-black focus:outline-none"
          />

          <textarea
            placeholder="Task description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full p-3 rounded-lg text-black focus:outline-none"
          />

          <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:scale-105 transition duration-200">
            Add Task
          </button>
        </form>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search tasks..."
          className="flex-1 p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Loading State */}
      {loading && (
        <p className="text-gray-500 text-center">Loading tasks...</p>
      )}

      {/* Empty State */}
      {!loading && filteredTasks.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          No tasks found. Start by creating one ✨
        </div>
      )}

      {/* Tasks Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <h4 className="font-bold text-lg mb-2">
              {task.title}
            </h4>

            <p className="text-gray-600 mb-4">
              {task.description || "No description provided."}
            </p>

            <span
              className={`inline-block px-3 py-1 text-sm rounded-full ${
                task.status === "completed"
                  ? "bg-green-100 text-green-600"
                  : "bg-yellow-100 text-yellow-600"
              }`}
            >
              {task.status}
            </span>

            <button
              onClick={() => handleDelete(task._id)}
              className="block mt-4 text-red-500 hover:text-red-700 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;