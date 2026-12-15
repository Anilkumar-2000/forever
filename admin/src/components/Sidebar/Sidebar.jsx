import React from "react";

import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/assets";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="nav-links">
        <NavLink
          to="/add"
          className={({ isActive }) => (isActive ? "active" : "nav-item")}
        >
          <img src={assets.add_icon} className="nav-icon" />
          <p className="nav-item-name">Add</p>
        </NavLink>
        <NavLink
          to="/list"
          className={({ isActive }) => (isActive ? "active" : "nav-item")}
        >
          <img src={assets.parcel_icon} className="nav-icon" />
          <p className="nav-item-name">List</p>
        </NavLink>
        <NavLink
          to="/orders"
          className={({ isActive }) => (isActive ? "active" : "nav-item")}
        >
          <img src={assets.order_icon} className="nav-icon" />
          <p className="nav-item-name">Orders</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
