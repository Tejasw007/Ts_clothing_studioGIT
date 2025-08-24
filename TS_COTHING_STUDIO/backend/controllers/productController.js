const Product = require('../models/product');

exports.getAllProducts = (req, res) => {
  const filters = {
    category: req.query.category,
    size: req.query.size,
    color: req.query.color
  };
  Product.getAll(filters, (err, products) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(products);
  });
};

exports.getProductById = (req, res) => {
  Product.getById(req.params.id, (err, product) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  });
};

exports.createProduct = (req, res) => {
  Product.create(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, ...req.body });
  });
};

exports.updateProduct = (req, res) => {
  Product.update(req.params.id, req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product updated' });
  });
};

exports.deleteProduct = (req, res) => {
  Product.delete(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product deleted' });
  });
}; 