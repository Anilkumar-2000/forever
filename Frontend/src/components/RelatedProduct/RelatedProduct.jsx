import React, { useEffect, useState } from "react";

import "./RelatedProduct.css";

import { ShopContext } from "../../context/ShopContext";
import { useContext } from "react";
import ProductCard from "../ProductCard/ProductCard";
import Title from "../Title/Title";

const RelatedProduct = (props) => {
  const { category, subCategory } = props
  const { products } = useContext(ShopContext);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter((item) => item.category === category);
      productsCopy = productsCopy.filter(
        (item) => item.subCategory === subCategory,
      );

      setRelatedProducts(productsCopy.slice(0, 5));
    
    }
  }, [products]);



  return (
    <div className="related-products">
      <div className="related-products-title-controller" >

      <Title text1={"Related"} text2={"Products"} />
      </div>

      <div className="related-products-list-container">
        {relatedProducts.map((item) => (
          <ProductCard product={item} key={item._id} />
        ))}
      </div>
    </div>
  );
};

export default RelatedProduct;
