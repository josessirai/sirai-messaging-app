// Demo mode for GitHub Pages - simulates Socket.IO functionality
let socket = null;
let isDemo = true;
let demoUsers = ['Alice', 'Bob', 'Charlie'];
let demoMessages = [
    { username: 'Alice', message: 'Hey everyone! Welcome to Sirai!', timestamp: '10:00 AM' },
    { username: 'Bob', message: 'Thanks Alice! This looks great.', timestamp: '10:01 AM' },
    { username: 'Charlie', message: 'Nice work on the UI design!', timestamp: '10:02 AM' }
];

// DOM elements
const loginScreen = document.getElementById('loginScreen');
const chatApp = document.getElementById('chatApp');
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('usernameInput');
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const messagesList = document.getElementById('messagesList');
const usersList = document.getElementById('usersList');
const currentUserElement = document.getElementById('currentUser');
const userCountElement = document.getElementById('userCount');
const typingIndicator = document.getElementById('typingIndicator');
const logoutBtn = document.getElementById('logoutBtn');
const toastContainer = document.getElementById('toastContainer');

// Application state
let currentUsername = '';
let typingTimer;
let isTyping = false;

// Utility functions
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function getAvatarLetter(username) {
    return username.charAt(0).toUpperCase();
}

function scrollToBottom() {
    const messagesContainer = document.getElementById('messagesContainer');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function createMessageElement(messageData) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    
    const isOwnMessage = messageData.username === currentUsername;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${getAvatarLetter(messageData.username)}</div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-username">${messageData.username}</span>
                <span class="message-time">${messageData.timestamp}</span>
            </div>
            <div class="message-text">${escapeHtml(messageData.message)}</div>
        </div>
    `;
    
    if (isOwnMessage) {
        messageDiv.classList.add('own-message');
    }
    
    return messageDiv;
}

function createSystemMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'system-message';
    messageDiv.textContent = message;
    return messageDiv;
}

function updateUsersList(users) {
    usersList.innerHTML = '';
    users.forEach(username => {
        const userDiv = document.createElement('div');
        userDiv.className = 'user-item';
        userDiv.innerHTML = `
            <div class="user-avatar">${getAvatarLetter(username)}</div>
            <span class="user-name">${username}</span>
        `;
        usersList.appendChild(userDiv);
    });
    
    if (isDemo) {
        userCountElement.textContent = `Demo Mode - ${users.length} users`;
    } else {
        userCountElement.textContent = `${users.length} user${users.length !== 1 ? 's' : ''} online`;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Demo mode functions
function initializeDemo() {
    // Load demo messages
    demoMessages.forEach(messageData => {
        const messageElement = createMessageElement(messageData);
        messagesList.appendChild(messageElement);
    });
    
    // Add current user to demo users if not already present
    if (!demoUsers.includes(currentUsername)) {
        demoUsers.push(currentUsername);
    }
    
    updateUsersList(demoUsers);
    scrollToBottom();
    
    // Simulate occasional demo activity
    setTimeout(() => {
        simulateDemoActivity();
    }, 10000);
}

function simulateDemoActivity() {
    if (!isDemo || loginScreen.style.display !== 'none') return;
    
    const demoUser = demoUsers[Math.floor(Math.random() * (demoUsers.length - 1))];
    if (demoUser === currentUsername) return;
    
    const demoMessage = [
        'Great chatting with everyone!',
        'How is everyone doing?',
        'This demo is pretty cool!',
        'Thanks for checking out Sirai!',
        'Hope you like the interface!'
    ][Math.floor(Math.random() * 5)];
    
    const messageData = {
        username: demoUser,
        message: demoMessage,
        timestamp: getCurrentTime()
    };
    
    const messageElement = createMessageElement(messageData);
    messagesList.appendChild(messageElement);
    scrollToBottom();
    
    // Schedule next demo activity
    setTimeout(() => {
        simulateDemoActivity();
    }, 15000 + Math.random() * 20000);
}

// Initialize Socket.IO or demo mode
function initializeSocket() {
    if (typeof io !== 'undefined') {
        try {
            socket = io();
            isDemo = false;
        } catch (error) {
            console.log('Socket.IO server not available, using demo mode');
            socket = null;
            isDemo = true;
        }
    } else {
        console.log('Socket.IO not loaded, using demo mode');
        isDemo = true;
    }
}

// Event listeners
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    
    if (username.length < 2) {
        showToast('Username must be at least 2 characters long', 'error');
        return;
    }
    
    if (username.length > 20) {
        showToast('Username must be less than 20 characters', 'error');
        return;
    }
    
    currentUsername = username;
    currentUserElement.textContent = username;
    
    if (isDemo) {
        // Demo mode
        loginScreen.classList.add('hidden');
        chatApp.classList.remove('hidden');
        messageInput.focus();
        showToast('Welcome to Sirai Demo!', 'success');
        initializeDemo();
    } else {
        // Real Socket.IO connection
        socket.emit('join', username);
        loginScreen.classList.add('hidden');
        chatApp.classList.remove('hidden');
        messageInput.focus();
        showToast('Welcome to Sirai!', 'success');
    }
});

messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value.trim();
    
    if (message) {
        const messageData = {
            username: currentUsername,
            message: message,
            timestamp: getCurrentTime()
        };
        
        if (isDemo) {
            // Demo mode - add message locally
            const messageElement = createMessageElement(messageData);
            messagesList.appendChild(messageElement);
            scrollToBottom();
        } else {
            // Real Socket.IO
            socket.emit('chat message', { message });
        }
        
        messageInput.value = '';
        
        // Stop typing indicator
        if (isTyping) {
            isTyping = false;
            if (!isDemo) {
                socket.emit('stop typing');
            }
        }
    }
});

messageInput.addEventListener('input', () => {
    if (!isDemo) {
        handleTyping();
    }
});

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        messageForm.dispatchEvent(new Event('submit'));
    }
});

logoutBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) {
        location.reload();
    }
});

function handleTyping() {
    if (!isTyping) {
        isTyping = true;
        socket.emit('typing');
    }
    
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
        isTyping = false;
        socket.emit('stop typing');
    }, 1000);
}

// Socket event listeners (only for real connections)
function setupSocketListeners() {
    if (isDemo || !socket) return;
    
    socket.on('connect', () => {
        console.log('Connected to server');
    });

    socket.on('disconnect', () => {
        showToast('Disconnected from server. Trying to reconnect...', 'error');
    });

    socket.on('reconnect', () => {
        showToast('Reconnected to server!', 'success');
    });

    socket.on('chat message', (messageData) => {
        const messageElement = createMessageElement(messageData);
        messagesList.appendChild(messageElement);
        scrollToBottom();
    });

    socket.on('message history', (messages) => {
        messagesList.innerHTML = '';
        messages.forEach(messageData => {
            const messageElement = createMessageElement(messageData);
            messagesList.appendChild(messageElement);
        });
        scrollToBottom();
    });

    socket.on('user joined', (username) => {
        const systemMessage = createSystemMessage(`${username} joined the chat`);
        messagesList.appendChild(systemMessage);
        scrollToBottom();
        showToast(`${username} joined the chat`, 'success');
    });

    socket.on('user left', (username) => {
        const systemMessage = createSystemMessage(`${username} left the chat`);
        messagesList.appendChild(systemMessage);
        scrollToBottom();
        showToast(`${username} left the chat`, 'info');
    });

    socket.on('users update', (users) => {
        updateUsersList(users);
    });

    socket.on('user typing', (username) => {
        typingIndicator.textContent = `${username} is typing...`;
        typingIndicator.classList.remove('hidden');
    });

    socket.on('user stop typing', () => {
        typingIndicator.classList.add('hidden');
    });
}

// Initialize
initializeSocket();
setupSocketListeners();
usernameInput.focus();

// Handle window resize for responsive design
window.addEventListener('resize', () => {
    setTimeout(scrollToBottom, 100);
});

// Handle visibility change to focus input when page becomes visible
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !loginScreen.classList.contains('hidden')) {
        if (currentUsername) {
            messageInput.focus();
        } else {
            usernameInput.focus();
        }
    }
});
