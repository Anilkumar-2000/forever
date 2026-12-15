import React from "react";

import "./BestSeller.css";
import Title from "../Title/Title";

import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";

import ProductCard from "../ProductCard/ProductCard";

const BestSeller = () => {
  const { products } = useContext(ShopContext);

  return (
    <div className="best-sellers">
      <div className="best-seller-title-container">
        <Title text1={"Best"} text2={"Sellers"} />
      </div>
      <p className="latest-collection-description">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur,
        reiciendis? Saepe possimus distinctio corrupti. Mollitia laudantium
        perferendis quo eum minus.
      </p>

      <div className="products-container">
        {products.slice(10, 15).map((product, index) => (
          <ProductCard product={product} key={index} />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
