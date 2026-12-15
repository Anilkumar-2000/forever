import React, { useState } from "react";

import "./Login.css";
import axios from "axios";
import { backendURL } from "../../App";
const Login = (props) => {
  const { setToken } = props;

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      const response = await axios.post(backendURL + "/api/user/admin", {
        data,
      });
      console.log(response.data.token);
      if (response.data.token) {
        setToken(response.data.token);
        localStorage.setItem("jwtToken", response.data.token)
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login-child">
        <form className="admin-login-form" onSubmit={onSubmitHandler}>
          <h2>Admin Panel</h2>
          <div className="admin-login-input">
            <lable htmlFor="adminEmail" className="admin-email">
              Email
            </lable>

            <input
              className="admin-input"
              type="email"
              id="adminEmail"
              name="email"
              onChange={onChangeHandler}
              required
            />
          </div>
          <div className="admin-login-input">
            <lable htmlFor="adminPassword" className="admin-email">
              Password
            </lable>

            <input
              className="admin-input"
              type="password"
              id="adminPassword"
              name="password"
              onChange={onChangeHandler}
              required
            />
          </div>
          <button type="submit" className="admin-login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
