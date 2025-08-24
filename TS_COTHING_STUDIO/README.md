# TS Clothing Studio 🛍️

A modern, Gen Z-inspired e-commerce website built with Node.js, Express, MySQL, and vanilla JavaScript. Features a bold design with floating buttons, smooth animations, and a fully responsive interface.

## 🚀 Features

- **Modern Design**: Gen Z aesthetic with bold fonts, floating buttons, and smooth transitions
- **Fully Responsive**: Mobile-friendly design that works on all devices
- **Dark Mode**: Toggle between light and dark themes
- **Product Management**: Full CRUD operations for products (admin only)
- **User Authentication**: Register, login, and user management
- **Shopping Cart**: Add items, manage quantities, and checkout
- **Order Management**: Track orders and manage inventory
- **Admin Dashboard**: Complete admin panel for managing products, users, and orders
- **Search & Filters**: Filter products by category, size, and color
- **RESTful API**: Clean API endpoints for all operations

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MySQL** database (via XAMPP)
- **bcryptjs** for password hashing
- **jsonwebtoken** for authentication
- **CORS** for cross-origin requests

### Frontend
- **HTML5** with semantic markup
- **TailwindCSS** for styling (via CDN)
- **Vanilla JavaScript** for interactivity
- **LocalStorage** for cart management
- **Responsive design** with mobile-first approach

## 📋 Prerequisites

Before running this project, make sure you have:

1. **XAMPP** installed and running
2. **Node.js** (version 14 or higher)
3. **npm** (comes with Node.js)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd TS_COTHING_STUDIO
```

### 2. Database Setup

1. **Start XAMPP**:
   - Open XAMPP Control Panel
   - Start Apache and MySQL services
   - Ensure MySQL is running on port 3306

2. **Create Database**:
   - Open your browser and go to `http://localhost/phpmyadmin`
   - Create a new database named `tsclothing`
   - Import the `backend/sample_data.sql` file to set up tables and sample data

3. **Configure Database Connection**:
   - Open `backend/db.js`
   - Update the MySQL credentials if needed:
     ```javascript
     const connection = mysql.createConnection({
       host: 'localhost',
       user: 'root', // Your MySQL username
       password: '', // Your MySQL password
       database: 'tsclothing',
       port: 3306
     });
     ```

### 3. Backend Setup

1. **Install Dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Start the Server**:
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:5000`

### 4. Frontend Setup

1. **Deploy to XAMPP**:
   - Copy the entire `frontend` folder to your XAMPP `htdocs` directory
   - Rename it to `tsclothing` (optional)
   - Your site will be accessible at `http://localhost/tsclothing`

2. **Alternative: Use Live Server**:
   - If you have VS Code, install the Live Server extension
   - Right-click on `frontend/index.html` and select "Open with Live Server"

## 📁 Project Structure

```
TS_COTHING_STUDIO/
├── backend/
│   ├── controllers/
│   │   ├── productController.js
│   │   ├── userController.js
│   │   └── orderController.js
│   ├── models/
│   │   ├── product.js
│   │   ├── user.js
│   │   └── order.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── userRoutes.js
│   │   └── orderRoutes.js
│   ├── db.js
│   ├── server.js
│   ├── sample_data.sql
│   └── package.json
├── frontend/
│   ├── assets/
│   ├── index.html
│   ├── shop.html
│   ├── product.html
│   ├── cart.html
│   ├── about.html
│   ├── contact.html
│   └── admin.html
└── README.md
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID
- `DELETE /api/users/:id` - Delete user (admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/user/:user_id` - Get user orders
- `GET /api/orders/:id` - Get order by ID

## 👤 Default Admin Account

After importing the sample data, you can login with:
- **Email**: admin@tsclothing.com
- **Password**: admin123

## 🎨 Design Features

- **Gen Z Aesthetic**: Bold fonts, vibrant colors, and modern layouts
- **Floating Elements**: Buttons and cards with subtle shadows and hover effects
- **Smooth Animations**: CSS transitions and hover effects throughout
- **Dark Mode**: Toggle between light and dark themes
- **Mobile-First**: Responsive design that works on all screen sizes
- **Modal Dialogs**: Login/register forms and product details in modals

## 🛒 Shopping Features

- **Product Catalog**: Browse all products with search and filters
- **Product Details**: View detailed product information with size selection
- **Shopping Cart**: Add items, manage quantities, and view cart
- **Checkout Process**: Complete order form with shipping and payment
- **Order History**: View past orders (for logged-in users)

## 🔧 Customization

### Adding Product Images
1. Place product images in the `frontend/assets/` directory
2. Update the `image` field in the database to match the filename
3. Images should be in JPG, PNG, or WebP format

### Modifying Styles
- All styling is done with TailwindCSS classes
- Custom CSS is minimal and located in the `<style>` tags of each HTML file
- The design system uses a consistent color palette (pink, purple, blue)

### Database Schema
The database includes tables for:
- **users**: User accounts and authentication
- **products**: Product catalog with details
- **orders**: Order information
- **order_items**: Individual items in each order

## 🚀 Deployment

### Local Development
1. Follow the installation steps above
2. Backend runs on `http://localhost:5000`
3. Frontend accessible via XAMPP or Live Server

### Production Deployment
1. Set up a production MySQL database
2. Update database credentials in `backend/db.js`
3. Set environment variables for JWT secrets
4. Deploy backend to a Node.js hosting service
5. Deploy frontend to a web server
6. Update API endpoints in frontend JavaScript files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check that XAMPP is running properly
2. Verify MySQL connection settings
3. Ensure all dependencies are installed
4. Check browser console for JavaScript errors
5. Verify API endpoints are accessible

## 🎉 Credits

- **Design Inspiration**: Overlays.com aesthetic
- **Icons**: Heroicons
- **Fonts**: Google Fonts (Montserrat)
- **Styling**: TailwindCSS

---

**TS Clothing Studio** - Where fashion meets technology! 🛍️✨ 