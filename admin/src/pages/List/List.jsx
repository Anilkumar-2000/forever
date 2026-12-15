import React, { useState } from "react";

import "./List.css";

import axios from "axios";
import { backendURL } from "../../App";
import toast from "react-hot-toast";
import { assets } from "../../assets/assets";
const List = ({ token }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${backendURL}/api/product/list`);

      if (response.data.success) {
        setList(response.data.data);
        console.log("list-items", response.data.data);
      } else {
        toast.error(response.data.message);
        console.log(response.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(response.error.message);
    }
  };

  const removeProduct = async (productId) => {
    try {
      const response = await axios.delete(
        `${backendURL}/api/product/remove/${productId}`,
        { headers: { token } },
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(response.error.message);
    }
  };

  useState(() => {
    fetchList();
  }, [list]);
  return (
    <div className="list">
      <div className="list-child">
        <div className="list-titles-cont">
          <b className="list-image">Image</b>
          <b className="list-name">Name</b>
          <b className="list-category">Category</b>
          <b className="list-price">Price</b>
          <b className="remove-btn-title"  >Action</b>
        </div>

        {list.map((item, i) => {
          return (
            <div key={i} className="list-titles-items">
              <img src={item.image[0]} className="list-image" />
              <p className="list-name">{item.name}</p>
              <p className="list-category">{item.category}</p>
              <p className="list-price">{item.price}</p>
              <button
                className="remove-btn"
                onClick={() => removeProduct(item._id)}
              >
                X
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;
List;
