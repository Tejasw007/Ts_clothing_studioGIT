-- Create database
CREATE DATABASE IF NOT EXISTS tsclothing;
USE tsclothing;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  is_admin BOOLEAN DEFAULT FALSE
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  description TEXT,
  price DECIMAL(10,2),
  image VARCHAR(255),
  category VARCHAR(50),
  size VARCHAR(20),
  color VARCHAR(30),
  stock INT
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  total DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  product_id INT,
  quantity INT,
  price DECIMAL(10,2),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Sample users
INSERT INTO users (name, email, password, is_admin) VALUES
('Admin User', 'admin@tsclothing.com', '$2a$10$adminhash', TRUE),
('Regular User', 'user@tsclothing.com', '$2a$10$userhash', FALSE);

-- Sample products
INSERT INTO products (name, description, price, image, category, size, color, stock) VALUES
('GenZ Hoodie', 'Trendy oversized hoodie for Gen Z.', 49.99, 'hoodie1.jpg', 'Hoodies', 'M', 'Black', 20),
('StreetStyle Tee', 'Bold streetwear t-shirt.', 29.99, 'tee1.jpg', 'T-Shirts', 'L', 'White', 30),
('Vibe Joggers', 'Comfy joggers for every mood.', 39.99, 'joggers1.jpg', 'Pants', 'S', 'Grey', 15),
('Neon Crop Top', 'Bright neon crop top.', 24.99, 'crop1.jpg', 'Tops', 'M', 'Neon Green', 25),
('Retro Windbreaker', '90s style windbreaker jacket.', 59.99, 'jacket1.jpg', 'Jackets', 'L', 'Blue', 10),
('Minimalist Cap', 'Simple, clean cap.', 19.99, 'cap1.jpg', 'Accessories', 'One Size', 'Beige', 40),
('Chunky Sneakers', 'Chunky sole sneakers.', 69.99, 'sneakers1.jpg', 'Shoes', '42', 'White', 12),
('Tie-Dye Sweatshirt', 'Colorful tie-dye sweatshirt.', 44.99, 'sweatshirt1.jpg', 'Sweatshirts', 'M', 'Multi', 18),
('Plaid Skirt', 'Classic plaid skirt.', 34.99, 'skirt1.jpg', 'Bottoms', 'S', 'Red', 22),
('Oversized Flannel', 'Cozy oversized flannel shirt.', 39.99, 'flannel1.jpg', 'Shirts', 'XL', 'Green', 16); 