import React from "react";

import "./CartTotal.css";

import Title from "../Title/Title";

import { ShopContext } from "../../context/ShopContext";
import { useContext } from "react";
const CartTotal = () => {
  const { currency, getCartTotalAmount ,navigate} = useContext(ShopContext);

  return (
    <div className="cart-totals-main">
      <div className="title-container">
        <Title text1={"CART"} text2={"TOTALS"} />
      </div>
      <div className="cart-total-details">
        <div>
          <p>Subtotal</p>
          <p>
            {currency}
            {getCartTotalAmount()}
          </p>
        </div>
        <hr />
        <div>
          <p>Shipping fee</p>
          <p>
            {currency}
            {getCartTotalAmount() > 0 ? 10 : 0}
          </p>
        </div>
        <hr />
        <div>
          <b>Total</b>
          <b>
            {currency}
            {getCartTotalAmount() > 0 ? getCartTotalAmount() + 10 : 0}
          </b>
        </div>
        <hr />
      </div>
   
    </div>
  );
};

import "./CartTotal.css";

export default CartTotal;
