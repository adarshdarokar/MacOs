import React from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";

const App = () => {
  const token = localStorage.getItem("token");

  return (
    <div>
      <Login />
      <Register />
      <Auth />
      {token ? <Dashboard /> : <Auth />}{" "}
    </div>
  );
};

export default App;
