# Deploy Sirai for Real-Time Chat

## 🚀 Quick Deploy Options

### Option 1: Deploy to Railway (Recommended - Free & Fast)

1. **Visit Railway**: https://railway.app/
2. **Sign up/Login** with GitHub
3. **Create New Project** → **Deploy from GitHub repo**
4. **Select**: `josessirai/sirai-messaging-app`
5. **Railway will auto-detect** Node.js and deploy!
6. **Get your live URL** in ~2 minutes

### Option 2: Deploy to Render

1. **Visit Render**: https://render.com/
2. **Sign up/Login** with GitHub
3. **New Web Service** → **Connect Repository**
4. **Select**: `josessirai/sirai-messaging-app`
5. **Settings**:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. **Deploy** - Get live URL in ~5 minutes

### Option 3: Deploy to Heroku

1. **Visit Heroku**: https://heroku.com/
2. **Create New App**
3. **Connect GitHub** repository
4. **Deploy** branch `main`
5. **Live URL** ready in ~3 minutes

## 🌐 After Deployment

Once deployed, you'll get a live URL like:
- Railway: `https://sirai-messaging-app-production-xxxx.up.railway.app/`
- Render: `https://sirai-messaging-app-xxxx.onrender.com/`
- Heroku: `https://sirai-messaging-app-xxxx.herokuapp.com/`

## ✨ Real-Time Features

Your deployed app will have:
- ✅ **Real-time messaging** between multiple users
- ✅ **Live user presence** (see who's online)
- ✅ **Typing indicators** 
- ✅ **Message history** (last 100 messages)
- ✅ **Join/leave notifications**
- ✅ **Responsive design** for mobile/desktop

## 🔗 Share Your Chat

1. **Copy the live URL** from your deployment platform
2. **Share with friends/colleagues**
3. **Everyone can join** by entering a username
4. **Start chatting in real-time!** 🎉

## 📱 How to Use

1. **Open the live URL** in any browser
2. **Enter your username**
3. **Start typing messages**
4. **See others join and chat live**
5. **Watch typing indicators** when someone is typing
6. **All messages are instant** across all users

## 🛠 Local Development

To run locally for development:
```bash
npm install
npm start
# Visit http://localhost:3000
```

## 🔧 Environment Variables

The app uses:
- `PORT` - Server port (auto-set by hosting platforms)

## 💡 Tips

- **Mobile-friendly** - Works great on phones
- **No registration** required - just pick a username
- **Messages are temporary** - stored in memory (not persistent)
- **Up to 100 users** can chat simultaneously
- **Message history** shows last 100 messages to new joiners

Ready to chat with the world! 🌍💬
