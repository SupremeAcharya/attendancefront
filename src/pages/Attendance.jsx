import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);

  const fetchAttendance = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/attendance");
      const data = await response.json();
      if (response.ok) {
        setAttendance(data.data);
        toast.success("Attendance fetched successfully!");
      }
    } catch (error) {
      console.error("Error fetching attendance:", error);
      toast.error("Failed to fetch attendance.");
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
      {/* Navigation Links */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-blue-800">Attendance Records</h1>
        <div className="flex gap-4">
          <Link to="/">
            <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded transition">
              Home
            </button>
          </Link>
          <Link to="/users">
            <button className="bg-purple-500 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition">
              Users
            </button>
          </Link>
        </div>
      </div>

      {/* Description */}
      <div className="text-center mb-6">
        <p className="text-blue-700 text-lg max-w-2xl mx-auto">
          This page displays the latest attendance records. Each record shows the user, 
          device UID, timestamp, status (IN/OUT), and the IP address. Click the button below 
          to refresh and fetch the most recent attendance data from the system.
        </p>
      </div>

      {/* Refresh Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={fetchAttendance}
          className="bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-6 rounded shadow-md transition transform hover:scale-105"
        >
          Refresh Attendance
        </button>
      </div>

      {/* Attendance Table */}
      {attendance.length > 0 ? (
        <div className="overflow-x-auto shadow-lg rounded-lg border border-blue-200">
          <table className="min-w-full divide-y divide-blue-200">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-blue-800">ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-blue-800">User ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-blue-800">Device UID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-blue-800">Timestamp</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-blue-800">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-blue-800">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-200 bg-white">
              {attendance.map((record) => (
                <tr key={record.id} className="hover:bg-blue-50 transition-colors">
                  <td className="px-4 py-2 text-sm text-blue-800">{record.id}</td>
                  <td className="px-4 py-2 text-sm text-blue-800">{record.userId}</td>
                  <td className="px-4 py-2 text-sm text-blue-800">{record.deviceUid}</td>
                  <td className="px-4 py-2 text-sm text-blue-800">
                    {new Date(record.timestamp).toLocaleString()}
                  </td>
                  <td className="px-5 py-2 text-sm flex items-center justify-center">
                    <span
                      className={`px-3 py-1 rounded text-white ${
                        record.status === "IN" ? "bg-green-500" : "bg-red-500"
                      }`}
                    >
                      {record.status === "IN" ? "IN" : "OUT"}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm text-blue-800">{record.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-blue-600 mt-4">
          No attendance data available yet. Click the refresh button to fetch.
        </p>
      )}
    </div>
  );
};

export default Attendance;





// import React from 'react'
// import { useState } from 'react';
// import { toast } from 'react-toastify';

// const HomePage = () => {

//     const [attendance, setAttendance] = useState([]);

//     const fetchAttendance = async () => {
//         try {
//             const response = await fetch( "http://localhost:5000/api/attendance");
//                     const data = await response.json();
//                     if (response.ok) {
//                         setAttendance(data);
//                         toast.success("Attendance fetched successfully!");
//         }
//         } catch (error) {
//             console.error("Error fetching attendance:", error);
//         }
//     };

//     const handleClick = async () => {
//         fetchAttendance();
//     }
        
//   return (
//     <div>
//         <button onClick={handleClick} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Get Attendance </button>
//     </div>
//   )
// }

// export default HomePage;