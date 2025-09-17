import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="flex justify-center items-center h-screen flex-col gap-10 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        Welcome to Attendance System
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Attendance Button */}
        <Link to="/attendance">
          <div className="group bg-white shadow-lg rounded-xl p-6 w-64 flex flex-col items-center cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl">
            <span className="text-6xl mb-4">📝</span>
            <h2 className="text-xl font-semibold mb-2 text-gray-700 group-hover:text-blue-600">
              Attendance
            </h2>
            <p className="text-gray-500 text-center group-hover:text-gray-700">
              View and manage attendance logs easily.
            </p>
          </div>
        </Link>

        {/* Users Button */}
        <Link to="/users">
          <div className="group bg-white shadow-lg rounded-xl p-6 w-64 flex flex-col items-center cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl">
            <span className="text-6xl mb-4">👤</span>
            <h2 className="text-xl font-semibold mb-2 text-gray-700 group-hover:text-green-600">
              Users
            </h2>
            <p className="text-gray-500 text-center group-hover:text-gray-700">
              Manage users and device information.
            </p>
          </div>
        </Link>
      </div>

      <p className="mt-10 text-gray-600 italic text-center">
        Select a section to get started quickly.
      </p>
    </div>
  );
};

export default HomePage;
