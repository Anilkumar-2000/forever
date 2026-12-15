import React, { useState } from "react";

import "./Login.css";

const Login = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [currState, setCurrState] = useState("signup");

  const onChangeHandler = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = (e) => {
    e.preventDefault();

    console.log(data);
    setData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="login">
      <form className="login-form" onSubmit={submitForm}>
        <h2 className="login-title">
          {currState === "signup" ? "Sign Up" : "Login"}
        </h2>
        <input
          type="text"
          placeholder="Name"
          name="name"
          value={data.name}
          className="login-input"
          onChange={onChangeHandler}
        />
        {currState === "signup" && (
          <input
            type="email"
            placeholder="Eamil"
            name="email"
            value={data.email}
            className="login-input"
            onChange={onChangeHandler}
          />
        )}
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={data.password}
          className="login-input"
          onChange={onChangeHandler}
        />
        <div className="login-buttons">
          <p>Forget Password</p>
          {currState === "signup" ? (
            <p>
              {" "}
              <span onClick={() => setCurrState("login")}>
                Login Here
              </span>{" "}
            </p>
          ) : (
            <p>
              {" "}
              <span onClick={() => setCurrState("signup")}>
                Create Account
              </span>{" "}
            </p>
          )}
        </div>
        <button className="login-btn" type="submit">
          {currState === "signup" ? "signup" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
