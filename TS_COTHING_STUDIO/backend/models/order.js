const db = require('../db');

const Order = {
  create: (user_id, total, items, callback) => {
    db.query('INSERT INTO orders (user_id, total) VALUES (?, ?)', [user_id, total], (err, result) => {
      if (err) return callback(err);
      const orderId = result.insertId;
      const values = items.map(item => [orderId, item.product_id, item.quantity, item.price]);
      db.query('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?', [values], (err2) => {
        if (err2) return callback(err2);
        callback(null, { orderId });
      });
    });
  },
  getByUserId: (user_id, callback) => {
    db.query('SELECT * FROM orders WHERE user_id = ?', [user_id], (err, orders) => {
      if (err) return callback(err);
      if (!orders.length) return callback(null, []);
      const orderIds = orders.map(o => o.id);
      db.query('SELECT * FROM order_items WHERE order_id IN (?)', [orderIds], (err2, items) => {
        if (err2) return callback(err2);
        // Attach items to orders
        orders.forEach(order => {
          order.items = items.filter(i => i.order_id === order.id);
        });
        callback(null, orders);
      });
    });
  },
  getAll: (callback) => {
    db.query('SELECT * FROM orders', (err, orders) => {
      if (err) return callback(err);
      if (!orders.length) return callback(null, []);
      const orderIds = orders.map(o => o.id);
      db.query('SELECT * FROM order_items WHERE order_id IN (?)', [orderIds], (err2, items) => {
        if (err2) return callback(err2);
        orders.forEach(order => {
          order.items = items.filter(i => i.order_id === order.id);
        });
        callback(null, orders);
      });
    });
  },
  getById: (id, callback) => {
    db.query('SELECT * FROM orders WHERE id = ?', [id], (err, orders) => {
      if (err) return callback(err);
      if (!orders.length) return callback(null, null);
      db.query('SELECT * FROM order_items WHERE order_id = ?', [id], (err2, items) => {
        if (err2) return callback(err2);
        const order = orders[0];
        order.items = items;
        callback(null, order);
      });
    });
  }
};

module.exports = Order; 