import React, { useEffect, useState } from "react";

import "./Cart.css";

import Title from "../../components/Title/Title";

import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import { assets } from "../../assets/assets";
import CartTotal from "../../components/CartTotal/CartTotal";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } =
    useContext(ShopContext);
  const [cartList, setCartList] = useState([]);

  useEffect(() => {
    const tempData = [];

    for (let items in cartItems) {
      for (let item in cartItems[items]) {
        if (cartItems[items][item]) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item],
          });
        }
      }
    }

    // console.log(tempData);
    setCartList(tempData);
  }, [cartItems]);

  return (
    <>
      <div className="cart">
        <div className="title-container">
          <Title text1={"YOUR"} text2={"CART"} />
        </div>
        {cartList.length > 0 && <hr />}
        <div className="cart-info-container">
          
          {cartList.map((item, index) => {
            const productData = products.find(
              (product) => product._id === item._id,
            );
            console.log("product data", productData);
            return (
              <div key={index}>
                <div className="cart-card" key={index}>
                  {/* cart card left */}
                  <div className="cart-card-left" key={productData._id}>
                    <img
                      src={productData.image[0]}
                      className="cart-product-image"
                    />
                    <div className="cart-card-info">
                      <p className="cart-card-name">{productData.name}</p>
                      <div className="cart-card-price-size">
                        <p className="cart-card-price">
                          {currency}
                          {productData.price}
                        </p>
                        <p className="cart-card-size">{item.size}</p>
                      </div>
                    </div>
                  </div>
                  {/* Cart card center */}
                  <div className="cart-card-center">
                    <input
                      type="number"
                      defaultValue={item.quantity}
                      min={1}
                      onChange={(e) =>
                        e.target.value === "" || e.target.value === "0"
                          ? null
                          : updateQuantity(
                              item._id,
                              item.size,
                              Number(e.target.value),
                            )
                      }
                    />
                  </div>
                  {/* cart card right */}
                  <div className="cart-card-right">
                    <button
                      onClick={() => updateQuantity(item._id, item.size, 0)}
                    >
                      <img src={assets.bin_icon} className="cart-remove-icon" />
                    </button>
                  </div>
                </div>
                {cartList.length > 0 && <hr className="cart-hr-line" />}
              </div>
            );
          })}
        </div>
        <CartTotal />
        <div className="checkout-btn-container">
          <button
            className="checkout-btn"
            onClick={() => navigate("/place-order")}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </>
  );
};

export default Cart;
