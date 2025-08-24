const db = require('../db');

const Product = {
  getAll: (filters, callback) => {
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];
    if (filters.category) {
      sql += ' AND category = ?';
      params.push(filters.category);
    }
    if (filters.size) {
      sql += ' AND size = ?';
      params.push(filters.size);
    }
    if (filters.color) {
      sql += ' AND color = ?';
      params.push(filters.color);
    }
    db.query(sql, params, callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM products WHERE id = ?', [id], (err, results) => {
      if (err) return callback(err);
      callback(null, results[0]);
    });
  },

  create: (data, callback) => {
    db.query('INSERT INTO products SET ?', data, callback);
  },

  update: (id, data, callback) => {
    db.query('UPDATE products SET ? WHERE id = ?', [data, id], callback);
  },

  delete: (id, callback) => {
    db.query('DELETE FROM products WHERE id = ?', [id], callback);
  }
};

module.exports = Product; 