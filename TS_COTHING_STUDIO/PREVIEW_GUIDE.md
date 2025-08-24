# 🖥️ TS Clothing Studio - Preview Guide

## 🚀 Quick Preview Options

### **Option 1: XAMPP Preview (Recommended)**
**Time**: 5 minutes | **Features**: Full functionality

1. **Start XAMPP**:
   - Open XAMPP Control Panel
   - Start Apache and MySQL
   - Ensure both are running (green)

2. **Setup Database**:
   - Go to: `http://localhost/phpmyadmin`
   - Create database: `tsclothing`
   - Import: `backend/sample_data.sql`

3. **Deploy Frontend**:
   - Copy entire `frontend` folder to: `C:\xampp\htdocs\tsclothing\`
   - Or create symlink: `mklink /D C:\xampp\htdocs\tsclothing E:\TS_COTHING_STUDIO\frontend`

4. **Preview Website**:
   - Visit: `http://localhost/tsclothing`
   - **Note**: Backend features won't work without Node.js

---

### **Option 2: VS Code Live Server (Easiest)**
**Time**: 2 minutes | **Features**: Frontend only

1. **Install VS Code**: [code.visualstudio.com](https://code.visualstudio.com)
2. **Install Live Server Extension**:
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search "Live Server"
   - Install by Ritwick Dey
3. **Open Project**:
   - File → Open Folder → Select `frontend` folder
4. **Start Server**:
   - Right-click `index.html`
   - Select "Open with Live Server"
5. **Preview**: `http://localhost:5500`

---

### **Option 3: Direct File Opening**
**Time**: 30 seconds | **Features**: Static pages only

1. **Navigate** to project folder
2. **Double-click** `frontend/index.html`
3. **Opens in browser**
4. **Note**: No backend functionality

---

### **Option 4: Full Stack Preview (Complete)**
**Time**: 10 minutes | **Features**: Everything works

1. **Install Node.js**: [nodejs.org](https://nodejs.org)
2. **Start Backend**:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. **Setup Database** (XAMPP or PlanetScale)
4. **Start Frontend** (Live Server or XAMPP)
5. **Test Everything**: Login, cart, admin, etc.

---

## 🎯 What You'll See

### **Home Page** (`index.html`)
- Hero section with "Gen Z Fashion, Unleashed"
- Featured products grid
- Floating buttons and animations
- Dark mode toggle

### **Shop Page** (`shop.html`)
- Product grid with filters
- Search functionality
- Category/size/color filters
- Add to cart buttons

### **Product Page** (`product.html`)
- Product details with images
- Size selection
- Quantity picker
- Add to cart functionality

### **Cart Page** (`cart.html`)
- Shopping cart items
- Quantity controls
- Checkout form
- Order summary

### **Admin Page** (`admin.html`)
- Product management
- User management
- Order overview
- Statistics dashboard

---

## 🔧 Troubleshooting

### **If XAMPP doesn't work**:
- Check if Apache and MySQL are running
- Verify port 80 isn't blocked
- Try different port in XAMPP config

### **If Live Server doesn't work**:
- Check if extension is installed
- Try different port (5500, 5501, etc.)
- Restart VS Code

### **If pages look broken**:
- Check browser console for errors
- Verify all files are in correct folders
- Clear browser cache

---

## 🌟 Preview Features

### **Working Without Backend**:
- ✅ All pages load and display
- ✅ Responsive design
- ✅ Dark mode toggle
- ✅ Animations and transitions
- ✅ Product images and layouts

### **Requires Backend**:
- ❌ Login/Register
- ❌ Add to cart
- ❌ Product filtering
- ❌ Admin dashboard
- ❌ Checkout process

---

## 🎉 Ready to Preview!

**Choose your preferred method and start exploring your TS Clothing Studio!**

**Recommended**: Start with **Option 2 (Live Server)** for quick preview, then use **Option 1 (XAMPP)** for full functionality. 

C:\xampp\htdocs\tsclothing\index.html
C:\xampp\htdocs\tsclothing\shop.html
C:\xampp\htdocs\tsclothing\product.html
C:\xampp\htdocs\tsclothing\cart.html
C:\xampp\htdocs\tsclothing\assets\
...etc. 

---

## If you use the **symlink** or **copy** method (recommended):

```
http://localhost/tsclothing/
```

---

## If you changed Apache’s DocumentRoot to your E: drive:

```
http://localhost/
```

---

## If you use **VS Code Live Server**:

It will be something like:

```
http://127.0.0.1:5500/
```
or
```
http://localhost:5500/
```

---

### **Just copy and paste the correct link above into Chrome’s address bar.**

If you used the symlink command I gave earlier, use:
> **[http://localhost/tsclothing/](http://localhost/tsclothing/)**

If you changed DocumentRoot, use:
> **[http://localhost/](http://localhost/)**

If you use Live Server, use the address shown in the VS Code bottom bar (usually `localhost:5500`).

---

**If you try the link and still see an error, let me know which method you used and what you see!** 