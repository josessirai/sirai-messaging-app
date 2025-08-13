# 🌐 Deploy Sirai to Render (Free Hosting)

Alternative free deployment option using Render.

## 🔧 Quick Deployment

### Step 1: Push to GitHub (if not done)
```bash
git remote add origin https://github.com/YOUR-USERNAME/sirai-messaging-app.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Render
1. **Go to render.com** and sign up with GitHub
2. **Click "New +" → "Web Service"**
3. **Connect your GitHub repository**
4. **Use these settings:**
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. **Click "Create Web Service"**

### Step 3: Access Your Live App
- Render gives you a URL like: `https://sirai-messaging-app.onrender.com`
- Share with anyone worldwide!

## ⚡ Features

✅ **Free tier available**  
✅ **Automatic HTTPS**  
✅ **Global access**  
✅ **Auto-deploys from GitHub**  

## 📝 Note

Free tier may "sleep" after 15 minutes of inactivity but wakes up automatically when accessed.
