import React from "react";

import "./Navbar.css";

import { assets } from "../../assets/assets";

import { useNavigate } from "react-router-dom";

const Navbar = ({ setToken }) => {
  const navigate = useNavigate();

  const removeToken = () => {
    localStorage.removeItem("jwtToken");
    setToken("");
  };

  return (
    <div className="admin-navbar">
      <div className="admin-navbar-child">
        <img src={assets.logo} className="admin-navbar-image" />
        <button className="admin-navbar-button" onClick={removeToken}>
          Logout
        </button>
      </div>
      <hr className="admin-navbar-hr-line" />
    </div>
  );
};

export default Navbar;
