# Sirai - Real-time Messaging App

A modern, real-time messaging application built with HTML, CSS, Node.js, and Socket.IO.

## Features

- **Real-time messaging** - Send and receive messages instantly
- **User presence** - See who's online and when users join/leave
- **Typing indicators** - Know when someone is typing
- **Message history** - New users see the last 100 messages
- **Responsive design** - Works on desktop and mobile devices
- **Modern UI** - Clean, professional interface
- **Toast notifications** - Get notified of important events
- **Username validation** - Prevent empty or invalid usernames

## Setup Instructions

### Prerequisites

Make sure you have Node.js installed on your system. You can download it from [nodejs.org](https://nodejs.org/).

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd sirai-messaging-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Usage

1. **Join the chat:** Enter a username (2-20 characters) and click "Join Chat"
2. **Send messages:** Type your message and press Enter or click Send
3. **View online users:** Check the sidebar to see who's currently online
4. **Typing indicators:** Start typing to show others you're composing a message
5. **Logout:** Click the Logout button in the header to leave the chat

## Project Structure

```
sirai-messaging-app/
├── server.js          # Node.js server with Socket.IO
├── package.json       # Project dependencies and scripts
├── README.md          # This file
└── public/            # Client-side files
    ├── index.html     # Main HTML file
    ├── style.css      # CSS styles
    └── script.js      # Client-side JavaScript
```

## Technical Details

### Backend (Node.js + Socket.IO)
- Express.js for serving static files
- Socket.IO for real-time communication
- In-memory storage for users and messages
- Message history (last 100 messages)
- User presence tracking

### Frontend (HTML + CSS + JavaScript)
- Responsive design with CSS Grid/Flexbox
- Socket.IO client for real-time communication
- Modern UI with smooth animations
- Toast notifications for user feedback
- Typing indicators and user presence

## Features in Detail

### Real-time Communication
- Messages are instantly broadcast to all connected users
- Connection status indicators
- Automatic reconnection on network issues

### User Experience
- Clean, modern interface
- Smooth animations and transitions
- Mobile-responsive design
- Keyboard shortcuts (Enter to send)
- Focus management for accessibility

### Security Features
- HTML escaping to prevent XSS attacks
- Input validation on client and server
- Username length restrictions

## Customization

### Styling
Edit `public/style.css` to customize the appearance:
- Colors and gradients
- Fonts and typography
- Layout and spacing
- Animations and effects

### Server Configuration
Edit `server.js` to modify:
- Port number (default: 3000)
- Message history limit (default: 100)
- Socket.IO configuration

## Deployment

### Local Development
The app runs on `http://localhost:3000` by default.

### Production Deployment
1. Set the `PORT` environment variable
2. Ensure all dependencies are installed
3. Run `npm start`
4. Configure reverse proxy (nginx/Apache) if needed

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Sharing & Collaboration

### Sharing via GitHub

1. **Create a GitHub repository:**
   - Go to [GitHub.com](https://github.com) and create a new repository
   - Name it "sirai-messaging-app" or any name you prefer
   - Don't initialize with README (since we already have one)

2. **Push your code to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/sirai-messaging-app.git
   git branch -M main
   git push -u origin main
   ```

3. **Share the repository URL with others**

### Sharing via ZIP file

1. **Create a ZIP archive:**
   - Select all project files (except node_modules)
   - Right-click and "Send to > Compressed folder"
   - Share the ZIP file via email, cloud storage, etc.

2. **Recipients can:**
   - Extract the ZIP file
   - Run `npm install` to install dependencies
   - Follow the setup instructions above

### Live Demo Sharing

For a live demo that others can access:

1. **Deploy to cloud platforms:**
   - [Heroku](https://heroku.com) (free tier available)
   - [Railway](https://railway.app)
   - [Render](https://render.com)
   - [Vercel](https://vercel.com)

2. **Local network sharing:**
   - Run the app with `npm start`
   - Find your local IP address
   - Others on the same network can access via `http://YOUR-IP:3000`

3. **Internet deployment (worldwide access):**
   - **Railway**: Free hosting at railway.app (recommended)
   - **Render**: Free hosting at render.com
   - **Vercel**: Free static + serverless hosting
   - **Heroku**: Popular platform (paid plans)

4. **Quick internet access (testing/demos):**
   - **ngrok**: Instant tunneling for temporary access
   - Perfect for showing your app to remote friends/family

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning or building your own messaging app!

## Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure Node.js and npm are properly installed
3. Verify port 3000 is available
4. Check your browser's developer tools for client-side errors

---

**Sirai** - Connect and chat in real-time! 🚀
