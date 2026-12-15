import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import "./Product.css";

import { ShopContext } from "../../context/ShopContext";
import { assets } from "../../assets/assets";
import RelatedProduct from "../../components/RelatedProduct/RelatedProduct";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setMainImage(item.image[0]);

        return null;
      }
    });
  };

  useEffect(() => {
    if (products.length !== 0) {
      fetchProductData();
    }
  }, [productId, products]);



  return productData ? (
    <div className="product">
      <div className="product-child">
        {/* Product Left */}
        <div className="product-left">
          <div className="product-images-arr">
            {productData?.image.map((item, index) => (
              <img
                key={index}
                src={item}
                className="product-item-image"
                onClick={() => setMainImage(item)}
              />
            ))}
          </div>
          <img src={mainImage && mainImage} className="product-main-image" />
        </div>
        {/* Product Right */}
        <div className="product-right">
          <h2 className="product-name">{productData?.name}</h2>
          <div className="product-rating-container">
            {Array(5)
              .fill(0)
              .map((_, index) => (
                <img
                  key={index}
                  src={index < 4 ? assets.star_icon : assets.star_dull_icon}
                  className="product-rating-img"
                />
              ))}
          </div>
          <p className="product-price">
            {currency}
            {productData?.price}
          </p>
          <p className="product-description">{productData?.description}</p>
          <div className="size-container">
            <p className="size-title">Select Size</p>
            <div className="size-child-container">
              {productData?.sizes.map((item, index) => (
                <button
                  key={index}
                  className={`${item === size ? "size-selected" : "size-not-selected"} size`}
                  onClick={() => setSize(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            className="product-add-to-cart"
            onClick={() => addToCart(productData._id, size)}
          >
            ADD TO CART
          </button>

          <hr className="product-hr-line" />
          <div className="product-additional-info">
            <span>100% Original product.</span> <br />
            <span>Cash on delivery is available on this product.</span>
            <br />
            <span>Easy return and exchange policy within 7 days.</span>
            <br />
          </div>
        </div>
      </div>
      {/* Description && Review */}
      <div className="product-description-and-review">
        <div className="product-description-and-review-child">
          <p>Description</p>
          <p>Review</p>
        </div>
        <div className="product-full-description">
          <p>
            An e-commerce website is an online platform that facilitates the
            buying and selling of products or services over the internet. It
            serves as a virtual marketplace where businesses and individuals can
            showcase their products, interact with customers, and conduct
            transactions without the need for a physical presence. E-commerce
            websites have gained immense popularity due to their convenience,
            accessibility, and the global reach they offer.
          </p>
          <br />
          <p>
            E-commerce websites typically display products or services along
            with detailed descriptions, images, prices, and any available
            variations (e.g., sizes, colors). Each product usually has its own
            dedicated page with relevant information.
          </p>
        </div>
        <RelatedProduct
          category={productData.category}
          subCategory={productData.subCategory}
        />
      </div>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
