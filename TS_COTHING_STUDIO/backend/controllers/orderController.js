const Order = require('../models/order');

exports.createOrder = (req, res) => {
  const { user_id, total, items } = req.body;
  if (!user_id || !total || !items || !Array.isArray(items)) return res.status(400).json({ error: 'Missing fields' });
  Order.create(user_id, total, items, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ orderId: result.orderId });
  });
};

exports.getUserOrders = (req, res) => {
  const user_id = req.params.user_id;
  Order.getByUserId(user_id, (err, orders) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(orders);
  });
};

exports.getAllOrders = (req, res) => {
  Order.getAll((err, orders) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(orders);
  });
};

exports.getOrderById = (req, res) => {
  Order.getById(req.params.id, (err, order) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  });
}; 