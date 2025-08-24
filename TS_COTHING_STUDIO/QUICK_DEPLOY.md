# 🚀 TS Clothing Studio - Quick Deployment Guide

**Get your website live in 15-20 minutes!**

## 📋 Prerequisites
- GitHub account
- 15-20 minutes of time

---

## 🗄️ Step 1: Database Setup (PlanetScale) - 5 minutes

1. **Go to PlanetScale**: https://planetscale.com
2. **Sign up** for free account
3. **Create database**:
   - Click "New Database"
   - Name: `tsclothing`
   - Region: Choose closest to you
   - Click "Create Database"
4. **Get connection details**:
   - Click "Connect" → "Connect with MySQL"
   - Copy the connection string
5. **Import sample data**:
   - Use any MySQL client (or PlanetScale's web interface)
   - Import contents of `backend/sample_data.sql`

---

## 🔧 Step 2: Backend Deployment (Render) - 8 minutes

1. **Go to Render**: https://render.com
2. **Sign up** for free account
3. **Deploy backend**:
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - **Name**: `ts-clothing-backend`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
4. **Set Environment Variables**:
   - Go to your service settings
   - Add these variables:
     ```
     DB_HOST=your-planetscale-host
     DB_USER=your-planetscale-user
     DB_PASSWORD=your-planetscale-password
     DB_NAME=tsclothing
     DB_PORT=3307
     NODE_ENV=production
     ```
5. **Deploy**: Click "Create Web Service"
6. **Copy URL**: Save your backend URL (e.g., `https://ts-clothing-backend.onrender.com`)

---

## 🌐 Step 3: Frontend Deployment (Netlify) - 5 minutes

1. **Go to Netlify**: https://netlify.com
2. **Sign up** for free account
3. **Deploy frontend**:
   - Click "New site from Git"
   - Connect your GitHub repository
   - **Base directory**: `frontend`
   - **Build command**: (leave empty)
   - **Publish directory**: `.`
4. **Deploy**: Click "Deploy site"
5. **Copy URL**: Save your frontend URL (e.g., `https://ts-clothing-studio.netlify.app`)

---

## 🔗 Step 4: Connect Frontend to Backend - 2 minutes

1. **Update API URL**:
   - Go to your Netlify site settings
   - Find your site URL
   - Edit `frontend/js/config.js`:
     ```javascript
     API_BASE_URL: 'https://your-backend-url.onrender.com'
     ```
2. **Redeploy**: Commit and push changes

---

## ✅ Step 5: Test Your Website

1. **Visit your frontend URL**
2. **Test features**:
   - Browse products
   - Add to cart
   - Login/Register
   - Admin dashboard

---

## 🌟 Your Live Website URLs

- **Frontend**: `https://your-site-name.netlify.app`
- **Backend**: `https://your-backend-name.onrender.com`
- **Admin Login**: admin@tsclothing.com / admin123

---

## 🔧 Troubleshooting

### If backend fails to deploy:
- Check environment variables are set correctly
- Verify database connection string
- Check Render logs for errors

### If frontend can't connect to backend:
- Verify API URL in config.js
- Check CORS settings
- Test backend health endpoint

### If database connection fails:
- Verify PlanetScale credentials
- Check if database is accessible
- Ensure sample data was imported

---

## 🎉 Success!

Your **TS Clothing Studio** is now live on the internet with:
- ✅ Professional domain
- ✅ Mobile-responsive design
- ✅ Full e-commerce functionality
- ✅ Admin dashboard
- ✅ Secure database
- ✅ Fast loading times

**Share your website URL with the world!** 🌍✨ 