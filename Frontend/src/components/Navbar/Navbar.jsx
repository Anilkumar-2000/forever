import React, { useContext, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

import { assets } from "../../assets/assets";
import { ShopContext } from "../../context/ShopContext";

import "./Navbar.css";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { getCartCount, navigate } = useContext(ShopContext);

  return (
    <div className="navbar">
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        className="navbar-logo"
        alt="Logo"
      />

      {/* Desktop Navigation */}
      <div className="navbar-links">
        <NavLink to="/" className="navbar-link">
          <p>HOME</p>
          <hr />
        </NavLink>

        <NavLink to="/collection" className="navbar-link">
          <p>COLLECTION</p>
          <hr />
        </NavLink>

        <NavLink to="/about" className="navbar-link">
          <p>ABOUT</p>
          <hr />
        </NavLink>

        <NavLink to="/contact" className="navbar-link">
          <p>CONTACT</p>
          <hr />
        </NavLink>
      </div>

      {/* Navbar Actions */}
      <div className="navbar-actions">
        <Link to="/collection" className="navbar-icon-link">
          <img src={assets.search_icon} className="navbar-icon" alt="Search" />
        </Link>

        {/* Profile Dropdown */}
        <div className="profile-container" onClick={() => navigate("/login")}>
          <img
            src={assets.profile_icon}
            className="navbar-icon"
            alt="Profile"
          />

          <div className="profile-dropdown">
            <div className="profile-dropdown-content">
              <p>My Profile</p>
              <p onClick={() => navigate("/orders")}>Orders</p>
              <p>Logout</p>
            </div>
          </div>
        </div>

        {/* Cart */}
        <Link to="/cart" className="cart-link">
          <img
            src={assets.cart_icon}
            className="navbar-icon cart-icon"
            alt="Cart"
          />

          <span className="cart-count">{getCartCount() || 0}</span>
        </Link>

        {/* Mobile Menu Button */}
        <img
          src={assets.menu_icon}
          className="mobile-menu-icon"
          onClick={() => setVisible(true)}
          alt="Open menu"
        />
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`mobile-sidebar ${
          visible ? "mobile-sidebar-open" : "mobile-sidebar-closed"
        }`}
      >
        <div className="mobile-sidebar-content">
          <div
            className="mobile-sidebar-back"
            onClick={() => setVisible(false)}
          >
            <img
              className="mobile-back-icon"
              src={assets.dropdown_icon}
              alt=""
            />
            <p>Back</p>
          </div>

          <NavLink
            to="/"
            className="mobile-sidebar-link"
            onClick={() => setVisible(false)}
          >
            HOME
          </NavLink>

          <NavLink
            to="/collection"
            className="mobile-sidebar-link"
            onClick={() => setVisible(false)}
          >
            COLLECTION
          </NavLink>

          <NavLink
            to="/about"
            className="mobile-sidebar-link"
            onClick={() => setVisible(false)}
          >
            ABOUT
          </NavLink>

          <NavLink
            to="/contact"
            className="mobile-sidebar-link"
            onClick={() => setVisible(false)}
          >
            CONTACT
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
