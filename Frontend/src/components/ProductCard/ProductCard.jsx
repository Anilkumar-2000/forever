import React from "react";

import "./ProductCard.css";

import { Link } from "react-router-dom";

import { ShopContext } from "../../context/ShopContext";
import { useContext } from "react";
const ProductCard = (props) => {
  const { currency } = useContext(ShopContext);

  const { product } = props;
  return (
    <Link to={`/product/${product._id}`}>
      <div className="product-card">
        <div className="product-card-image-container">
          <img
            src={product?.image && product.image[0]}
            className="product-card-image"
          />
        </div>
        <p className="product-card-name">{product.name}</p>
        <p className="product-card-price">
          {currency}
          {product.price}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
