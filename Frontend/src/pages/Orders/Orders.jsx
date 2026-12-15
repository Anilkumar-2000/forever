import React from "react";

import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import Title from "../../components/Title/Title";

import "./Orders.css";

const Orders = () => {
  const { products, currency } = useContext(ShopContext);

  return (
    <div className="orders">
      <div>
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>
      <div className="order-sub">
        {products.slice(1, 4).map((product, index) => (
          <>
            <hr className="order-hr-line" />
            <div className="order-card">
              {/* Orders Left */}
              <div className="orders-left">
                <img src={product.image[0]} className="order-image" />
                <div>
                  <p className="order-name">{product.name}</p>
                  <div className="orders-sub-left">
                    <p className="order-price">
                      Price: {currency}
                      {product.price}
                    </p>
                    <p className="order-quantity">Quantity: 2</p>
                    <p className="product-size">Size: M</p>
                  </div>
                  <p className="order-date">
                    Date: <span className="order-date-sub">24-10-2026</span>
                  </p>
                </div>
              </div>
              {/* Order Center */}
              <div className="order-center">
                <div className="order-center-sub">
                  <p className="order-center-dot"></p>
                  <p className="order-center-status">Ready To ship</p>
                </div>
              </div>
              {/* Orders Right */}
              <p className="order-right">Track order</p>
            </div>
          </>
        ))}
      </div>
    </div>
  );
};

export default Orders;
