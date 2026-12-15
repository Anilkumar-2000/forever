import { createContext, useEffect, useState } from "react";

export const ShopContext = createContext();

import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from "axios"
// import { backendURL } from "../../../admin/src/App";

export const ShopContexProvider = (props) => {
  const currency = "$";
  const navigate = useNavigate();

  // CartItems object
  const [cartItems, setCartItems] = useState({});
  
  // Product Array
  const [products, setProducts] = useState([]);

  const backendURL = import.meta.env.VITE_BACKEND_URL;

  const addToCart = (itemId, size) => {
    let cart = { ...cartItems };

    if (!size) {
      return toast.error("Please select size");
    }

    if (cart[itemId]) {
      if (cart[itemId][size]) {
        cart[itemId][size] += 1;
      } else {
        cart[itemId][size] = 1;
      }
    } else {
      cart[itemId] = {};
      cart[itemId][size] = 1;
    }

    setCartItems(cart);
    toast.success("Item Added to cart ");
  };

  const getCartCount = () => {
    let totalCount = 0;

    for (let itemId in cartItems) {
      for (let size in cartItems[itemId]) {
        try {
          if (cartItems[itemId][size] > 0) {
            totalCount += cartItems[itemId][size];
          }
        } catch (error) {}
      }
    }
    return totalCount;
  };

  const getCartTotalAmount = () => {
    let totalAmount = 0;

    for (const items in cartItems) {
      let itemInfo = products.find((product, _) => product._id === items);
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        } catch (error) {}
      }
    }
    return totalAmount;
  };

  const updateQuantity = (itemId, size, quantity) => {
    let cart = { ...cartItems };

    cart[itemId][size] = quantity;
    setCartItems(cart);

    return quantity;
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendURL}/api/product/list`);
       console.log("response", response.data.data)
      if (response.data.success) {
        setProducts(response.data.data);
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

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    currency,
    cartItems,
    products,
    addToCart,
    updateQuantity,
    getCartCount,
    getCartTotalAmount,
    navigate,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};
