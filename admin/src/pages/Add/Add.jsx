import React, { useState } from "react";

import "./Add.css";
import { assets } from "../../assets/assets";

import axios from "axios";
import { toast } from "react-hot-toast";

import { backendURL } from "../../App";

const Add = ({ token }) => {
  const [images, setImage] = useState([null, null, null, null]);

  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Men",
    subCategory: "Topwear",
    sizes: [],
    bestSeller: false,
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSizeHandler = (size) => {
    setData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((item) => item !== size)
        : [...prev.sizes, size],
    }));
  };

  const onSubmitForm = async (e) => {
    try {
      e.preventDefault();
      console.log(images);
      console.log(data);

      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", data.price);
      formData.append("category", data.category);
      formData.append("subCategory", data.subCategory);
      formData.append("bestSeller", data.bestSeller);
      formData.append("sizes", JSON.stringify(data.sizes));

      images.forEach((image, i) => {
        if (image) {
          formData.append(`image${i + 1}`, image);
        }
      });

      const response = await axios.post(
        `${backendURL}/api/product/add`,
        formData,
        { headers: { token: token } },
      );

      console.log(response.data);
      if (response.data.success) {
        toast.success(response.data.message);
        setData({
          name: "",
          description: "",
          price: "",
          category: "Men",
          subCategory: "Topwear",
          sizes: [],
          bestSeller: false,
        });
        setImage([null, null, null, null]);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(response.data.message);
    }
  };
  return (
    <form className="admin-form" onSubmit={onSubmitForm}>
      <div className="image-upload-container">
        <p>Upload Image</p>

        <div className="image-upload-input-label-container">
          {images.map((image, i) => {
            return (
              <div className="image-and-input-container" key={i}>
                <label htmlFor={`image${i + 1}`}>
                  <img
                    className="upload-area"
                    src={
                      image ? URL.createObjectURL(image) : assets.upload_area
                    }
                  />
                </label>
                <input
                  type="file"
                  hidden
                  id={`image${i + 1}`}
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (!file) return null;

                    setImage((prev) => {
                      const updated = [...prev];
                      updated[i] = file;
                      return updated;
                    });
                  }}
                />
              </div>
            );
          })}
        </div>
        <div className="admin-add-inputs-container">
          <div className="admin-add-input-container">
            <label className="product-label">Name</label>
            <input
              type="text"
              className="product-input"
              name="name"
              value={data.name}
              onChange={onChangeHandler}
            />
          </div>
          <div className="admin-add-input-container">
            <label className="product-label">Description</label>
            <textarea
              type="text"
              className="product-input"
              name="description"
              value={data.description}
              onChange={onChangeHandler}
            ></textarea>
          </div>
          <div className="admin-add-input-container">
            <label className="product-label">Price</label>
            <input
              type="number"
              className="product-input"
              name="price"
              value={data.price}
              onChange={onChangeHandler}
            />
          </div>
        </div>
        <div className="select-inputs-container">
          <div>
            <div className="select-input-container">
              <label>Category</label>
              <select
                className="product-input"
                value={data.category}
                name="category"
                onChange={onChangeHandler}
              >
                {["Men", "Women", "Kids"].map((category, i) => (
                  <option value={category} key={i}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <div className="select-input-container">
              <label>Subcategory</label>
              <select
                className="product-input"
                name="subCategory"
                value={data.subCategory}
                onChange={onChangeHandler}
              >
                {["Topwear", "Bottomwear", "Winterwear"].map(
                  (subCategory, i) => (
                    <option value={subCategory} key={i}>
                      {subCategory}
                    </option>
                  ),
                )}
              </select>
            </div>
          </div>
        </div>
        <div className="size-and-best-seller-container">
          <p>Size</p>
          <div className="sizes-container">
            {["S", "M", "L", "XL", "XXL"].map((size, i) => (
              <p
                className={`${data.sizes.includes(size) ? "active-size-item" : "size-item"}`}
                name="sizes"
                key={i}
                onClick={() => onSizeHandler(size)}
              >
                {size}
              </p>
            ))}
          </div>

          <div className="bestseller-container">
            <p>Best Seller</p>
            <input
              type="checkbox"
              checked={data.bestSeller}
              onChange={(e) =>
                setData((prev) => ({ ...prev, bestSeller: e.target.checked }))
              }
              className="bestSeller-checkbox"
            />
          </div>
        </div>
      </div>
      <button className="add-submit-btn" type="submit">
        Submit
      </button>
    </form>
  );
};

export default Add;
