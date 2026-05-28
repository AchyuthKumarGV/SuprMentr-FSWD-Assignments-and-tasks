const Product = require("../models/productModel");

exports.getAllProducts = (req, res) => {
  res.json(Product.getAll());
};

exports.getProductById = (req, res, next) => {
  const id = parseInt(req.params.id);
  const product = Product.getById(id);

  if (!product) {
    return next(new Error("Product not found"));
  }

  res.json(product);
};

exports.addProduct = (req, res, next) => {
  const { id, name, price, category } = req.body;

  if (!id || !name || !price || !category) {
    return next(new Error("All fields are required"));
  }

  const newProduct = Product.add({ id, name, price, category });
  res.status(201).json(newProduct);
};