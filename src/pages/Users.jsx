import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/user");
      const data = await response.json();
      if (response.ok) {
        setUsers(data.data);
        toast.success("Users fetched successfully!");
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to fetch users.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 p-8">
      {/* Navigation Links */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-purple-800">User Management</h1>
        <div className="flex gap-4">
          <Link to="/">
            <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded transition">
              Home
            </button>
          </Link>
          <Link to="/attendance">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition">
              Attendance
            </button>
          </Link>
        </div>
      </div>

      {/* Description */}
      <div className="text-center mb-6">
        <p className="text-purple-700 text-lg max-w-2xl mx-auto">
          Here you can view all registered users from the system. Each user includes details like
          Device UID, Name, UserID, Privilege level, and the date they were created.
          Use the refresh button below to load the latest user data.
        </p>
      </div>

      {/* Refresh Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={fetchUsers}
          className="bg-purple-600 hover:bg-purple-800 text-white font-bold py-2 px-6 rounded shadow-md transition transform hover:scale-105"
        >
          Refresh Users
        </button>
      </div>

      {/* Users Table */}
      {users.length > 0 ? (
        <div className="overflow-x-auto shadow-lg rounded-lg border border-purple-200">
          <table className="min-w-full divide-y divide-purple-200">
            <thead className="bg-purple-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-purple-800">ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-purple-800">Device UID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-purple-800">UserID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-purple-800">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-purple-800">Privilege</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-purple-800">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-200 bg-white">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-purple-50 transition-colors">
                  <td className="px-4 py-2 text-sm text-purple-800">{user.id}</td>
                  <td className="px-4 py-2 text-sm text-purple-800">{user.deviceUid}</td>
                  <td className="px-4 py-2 text-sm text-purple-800">{user.userid || "-"}</td>
                  <td className="px-4 py-2 text-sm text-purple-800">{user.name || "-"}</td>
                  <td className="px-4 py-2 text-sm text-purple-800">{user.privilege}</td>
                  <td className="px-4 py-2 text-sm text-purple-800">
                    {new Date(user.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-purple-600 mt-4">
          No users data available yet. Click the refresh button to fetch users.
        </p>
      )}
    </div>
  );
};

export default Users;
