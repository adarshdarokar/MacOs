import React, { useEffect } from "react";

const Dashboard = () => {

  useEffect(() => {
    const token = localStorage.getItem("token");

    // 🔐 अगर token नहीं → redirect
    if (!token) {
      window.location.href = "/";
      return;
    }

    // 🔥 API call
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5000/profile", {
          method: "GET",
          headers: {
            Authorization: "Bearer " + token,
          },
        });

        const data = await res.json();
        console.log("Protected Data:", data);

      } catch (err) {
        console.log("Error:", err);
      }
    };

    fetchProfile();

  }, []);

  // 🚪 logout
  const handleLogout = () => {
    localStorage.removeItem("token");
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
  );
};

export default Dashboard;
