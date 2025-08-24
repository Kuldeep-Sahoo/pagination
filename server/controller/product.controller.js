import Product from "../models/Product.js";

// Add a new product
export const addProduct = async (req, res) => {
  try {
    const { prodName, prodDesc } = req.body;

    if (!prodName) {
      return res.status(400).json({ message: "Product name is required" });
    }

    const newProduct = new Product({ prodName, prodDesc });
    const savedProduct = await newProduct.save();

    res.status(201).json({
      message: "✅ Product added successfully",
      product: savedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get products with pagination
export const getProducts = async (req, res) => {
  try {
    let { page = 1, limit = 5 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const products = await Product.find().skip(skip).limit(limit);
    const total = await Product.countDocuments();

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
