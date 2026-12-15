import React, { useEffect, useState } from "react";

import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import "./PlaceOrder.css";

import Title from "../../components/Title/Title";
import CartTotal from "../../components/CartTotal/CartTotal";
import { assets } from "../../assets/assets";

const PlaceOrder = () => {
  const [method, setMethod] = useState("code");
  const {navigate} = useContext(ShopContext)
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    country: "",
    zipcode: "",
    phone: "",
  });

  const onChangeHandler = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = (e) => {
    e.preventDefault();
    console.log(data);
  };

  useEffect(() => {}, [data]);

  return (
    <div className="place-order">
      {/* Place order left */}
      <div className="place-order-left">
        <div className="place-order-title-container">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>

        <form onSubmit={submitForm} className="place-order-inputs-container">
          <div className="input-container">
            <input
              placeholder="First Name"
              className="input-element"
              name="firstName"
              onChange={onChangeHandler}
              value={data.firstName}
              type="text"
            />
            <input
              placeholder="Last Name"
              className="input-element"
              name="lastName"
              onChange={onChangeHandler}
              value={data.lastName}
              type="text"
            />
          </div>
          <input
            placeholder="Email address"
            className="input-element"
            type="email"
            name="email"
            onChange={onChangeHandler}
            value={data.email}
          />
          <input
            placeholder="Street"
            className="input-element"
            name="street"
            onChange={onChangeHandler}
            type="text"
          />
          <div className="input-container">
            <input
              placeholder="city"
              className="input-element"
              name="city"
              onChange={onChangeHandler}
              type="text"
              value={data.city}
            />
            <input
              placeholder="state"
              className="input-element"
              name="state"
              onChange={onChangeHandler}
              type="text"
              value={data.state}
            />
          </div>
          <div className="input-container">
            <input
              placeholder="Zip code"
              className="input-element"
              name="zipcode"
              onChange={onChangeHandler}
              type="number"
              value={data.zipcode}
            />
            <input
              placeholder="Country"
              className="input-element"
              name="country"
              type="text"
              onChange={onChangeHandler}
              value={data.country}
            />
          </div>
          <input
            placeholder="Phone"
            type="number"
            className="input-element"
            name="phone"
            onChange={onChangeHandler}
            value={data.phone}
          />
          <button type="submit" className="place-order-submit-btn">
            Submit
          </button>
        </form>
      </div>
      {/* Place order right */}
      <div className="place-order-right">
        <CartTotal />
        <div className="place-order-payments">
          <div className="title-container">
            <h2 className="payment-title">
              PAYMENT <span className="payment-method"> METHODS</span>{" "}
            </h2>
          </div>
          <div className="place-order-payment-logos">
            <div
              className="payment-logo-cont"
              onClick={() => setMethod("stripe")}
            >
              <p
                className={`${method === "stripe" ? "active-payment-dot" : "payment-select-dot"}`}
              ></p>
              <img src={assets.stripe_logo} />
            </div>
            <div
              className="payment-logo-cont"
              onClick={() => setMethod("razorpay")}
            >
              <p
                className={`${method === "razorpay" ? "active-payment-dot" : "payment-select-dot"}`}
              ></p>
              <img src={assets.razorpay_logo} />
            </div>
            <div className="payment-logo-cont" onClick={() => setMethod("cod")}>
              <p
                className={`${method === "cod" ? "active-payment-dot" : "payment-select-dot"}`}
              ></p>
              <p className="cash-on-delivery-title">CASH ON DELIVERY</p>
            </div>
          </div>
          <div className="place-order-btn-container" >

          <button className="place-order-button" onClick={()=> navigate("/orders")}  >PLACE ORDER</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
