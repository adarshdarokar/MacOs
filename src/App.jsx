import React from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Auth from "./components/Auth";

const App = () => {
  return (
    <div>
      <Login />
      <Register />
      <Auth />
    </div>
  );
};

export default App