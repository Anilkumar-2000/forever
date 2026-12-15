// Adding a Product

import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";

export const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      subCategory,
      bestSeller,
      price,
      sizes,
    } = req.body;

    console.log(req.body);

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined,
    );

    const imagesUrl = await Promise.all(

      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {resource_type: "image"});
        return result.secure_url
       }),


    );

    const productData = {
      name,
      description,
      price,
      category,
      subCategory,
      bestSeller: bestSeller === "true" ? true : false,
      date: Date.now(),
      image: imagesUrl,
      sizes: JSON.parse(sizes)
    };

    const product = new productModel(productData);
    await product.save();

    return res.json({
      success: true,
      message: "Product Added",
      data: product,
    });
  } catch (error) {
    console.log(error.message);
    console.error("Message:", error.message);
    console.error("HTTP code:", error.http_code);
    console.error("Details:", error.error);
    console.error("Response:", error.response?.body);
    console.dir(error, { depth: 5 });
    console.log("Error keys:", Object.keys(error));
    console.log("Error name:", error.name);
    console.log("Error stack:", error.stack);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Retrive Products List
export const listProduct = async (req, res) => {
  try {
    const products = await productModel.find({});
    return res.json({
      success: true,
      message: "Products Retrived Successfully",
      data: products,
    });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

// Retrive Product by Id
export const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await productModel.findById(productId);

    return res.json({
      success: true,
      message: "Product retrived successfully",
      data: product,
    });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

// Remove Product
export const removeProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    await productModel.findByIdAndDelete(productId);

    return res.json({
      success: true,
      message: "Product Removed",
    });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};
