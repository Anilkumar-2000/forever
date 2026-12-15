import { Route, Routes } from "react-router-dom";

import Add from "./pages/Add/Add";
import Orders from "./pages/Orders/Orders";
import List from "./pages/List/List";
import Navbar from "./components/Navbar/Navbar";
import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import { useState } from "react";
import Login from "./components/Login/Login";

import { Toaster } from "react-hot-toast";

export const backendURL = import.meta.env.VITE_BACKEND_URL;

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("jwtToken") || "");

  return (
    <div className="app-container">
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <div className="sidebar-outlet-container">
            <Sidebar />
            <div className="outlet-container">
              <Routes>
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<Orders token={token} />} />
              </Routes>
            </div>
          </div>
          <Toaster position="top-center" reverseOrder={true} />
        </>
      )}
    </div>
  );
};

export default App;
