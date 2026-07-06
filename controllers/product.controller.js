import expressAsyncHandler from "express-async-handler";
import * as Product from "../models/product.model.js";

export const addProduct = expressAsyncHandler(async (req, res) => {
  const { name, category, availability, description } = req.body;

  const image = req.file?.filename;

  try {
    const result = await Product.createProduct({
      name,
      category,
      availability,
      description,
      image,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      productId: result.insertId,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

export const getAllProducts = expressAsyncHandler(async (req, res) => {
  const products = await Product.getAllProducts();

  if (products.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No products found",
    });
  }

  res.status(200).json({
    success: true,
    data: products,
  });
});

export const updateProduct = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, category, availability, description } = req.body;
  console.log("Received data:", "image");

  const image = req.file?.filename;

  const result = await Product.updateProduct(id, {
    name,
    category,
    availability,
    description,
    image,
  });

  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Product updated successfully",
  });
});

export const deleteProduct = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;

  const result = await Product.deleteProduct(id);

  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});