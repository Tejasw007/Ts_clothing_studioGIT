# 🚀 Deployment Guide - TS Clothing Studio

This guide will help you deploy TS Clothing Studio to free hosting services.

## 📋 Prerequisites

- GitHub account
- Netlify account (free)
- Render account (free)
- PlanetScale account (free)

## 🗄️ Step 1: Set Up Database (PlanetScale)

1. **Create PlanetScale Account**
   - Go to [planetscale.com](https://planetscale.com)
   - Sign up for a free account
   - Create a new database called `tsclothing`

2. **Get Database Credentials**
   - Go to your database dashboard
   - Click "Connect" → "Connect with MySQL"
   - Copy the connection details

3. **Import Sample Data**
   - Use the connection string to connect to your database
   - Import the contents of `backend/sample_data.sql`

## 🔧 Step 2: Deploy Backend (Render)

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up for a free account

2. **Deploy Backend Service**
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Set the following:
     - **Name**: `ts-clothing-backend`
     - **Root Directory**: `backend`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Plan**: Free

3. **Set Environment Variables**
   - Go to your service settings
   - Add these environment variables:
     ```
     DB_HOST=your-planetscale-host
     DB_USER=your-planetscale-user
     DB_PASSWORD=your-planetscale-password
     DB_NAME=tsclothing
     DB_PORT=3306
     NODE_ENV=production
     ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy your service URL (e.g., `https://ts-clothing-backend.onrender.com`)

## 🌐 Step 3: Deploy Frontend (Netlify)

1. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up for a free account

2. **Deploy Frontend**
   - Click "New site from Git"
   - Connect your GitHub repository
   - Set the following:
     - **Base directory**: `frontend`
     - **Build command**: (leave empty)
     - **Publish directory**: `.`

3. **Update API URL**
   - After deployment, go to your site settings
   - Find your site URL (e.g., `https://ts-clothing-studio.netlify.app`)
   - Update `frontend/js/config.js` with your backend URL:
     ```javascript
     API_BASE_URL: 'https://your-backend-url.onrender.com'
     ```

4. **Redeploy**
   - Commit and push the changes
   - Netlify will automatically redeploy

## 🔗 Step 4: Update Frontend API Calls

Update all frontend files to use the config:

```javascript
// Replace all fetch calls like this:
fetch('http://localhost:5000/api/products')

// With this:
fetch(config.getApiUrl('/api/products'))
```

## ✅ Step 5: Test Your Deployment

1. **Test Backend**: Visit `https://your-backend-url.onrender.com/health`
2. **Test Frontend**: Visit your Netlify URL
3. **Test Features**: Try logging in, browsing products, adding to cart

## 🔧 Troubleshooting

### Backend Issues
- Check Render logs for errors
- Verify environment variables are set correctly
- Ensure database connection is working

### Frontend Issues
- Check browser console for API errors
- Verify API URL is correct in config.js
- Check Netlify deployment logs

### Database Issues
- Verify PlanetScale connection string
- Check if sample data was imported correctly
- Ensure database is accessible from Render

## 🌟 Your Live Website

Once deployed, your website will be available at:
- **Frontend**: `https://your-site-name.netlify.app`
- **Backend**: `https://your-backend-name.onrender.com`

## 📞 Support

If you encounter issues:
1. Check the deployment logs
2. Verify all environment variables
3. Test API endpoints individually
4. Check browser console for errors

---

**🎉 Congratulations! Your TS Clothing Studio is now live on the internet!** 