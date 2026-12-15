import "./LatestCollection.css";
import Title from "../Title/Title";

import { useContext } from "react";
import ProductCard from "../ProductCard/ProductCard";

import { ShopContext } from "../../context/ShopContext";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);

  return (
    <div className="latest-collections">
      <div className="latest-collection-title-container">
        <Title text1={"Latest"} text2={"Collection"} />
      </div>
      <p className="latest-collection-description">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur,
        reiciendis? Saepe possimus distinctio corrupti. Mollitia laudantium
        perferendis quo eum minus.
      </p>

      <div className="products-container">
        {products.slice(0, 10).map((product, index) => (
          <ProductCard product={product} key={index} />
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;
