import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authcontext"; 

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-xl p-6 hidden md:flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-600 mb-8">
            TaskFlow
          </h1>

          <nav className="space-y-4">
            <Link
              to="/dashboard"
              className="block px-4 py-2 rounded-lg hover:bg-blue-50 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/profile"
              className="block px-4 py-2 rounded-lg hover:bg-blue-50 transition"
            >
              Profile
            </Link>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 min-h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;