import { useEffect, useState } from "react";
import api from "../api/axios";

const Profile = () => {
  const [user, setUser] = useState({ name: "", email: "" });

  const fetchProfile = async () => {
    const res = await api.get("/auth/profile");
    setUser(res.data);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await api.put("/auth/profile", user);
    alert("Profile updated");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h2 className="text-xl font-bold mb-4">Profile</h2>

        <input
          type="text"
          value={user.name}
          className="w-full p-2 border rounded mb-3"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input
          type="email"
          value={user.email}
          className="w-full p-2 border rounded mb-3"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Update
        </button>
      </form>
    </div>
  );
};

export default Profile;