import React from 'react'
import { useEffect } from 'react';


const Dashboard = () => {
      useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/";
    }
  }, []);
 const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-3xl font-bold">Welcome to Dashboard 🔥</h1>

      <button
        onClick={handleLogout}
        className="mt-6 px-6 py-2 bg-red-600 rounded-lg hover:bg-red-700"
      >
        Logout
      </button>
    </div>

  )
}

export default Dashboard