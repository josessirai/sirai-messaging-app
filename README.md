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
