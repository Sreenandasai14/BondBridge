# 🌍 BondBridge AI - AI-Based Global Relationship Matching Platform

A complete, production-ready web application that connects people globally using AI-based emotional and interest compatibility matching. Find friends, mentors, family figures, and meaningful relationships through intelligent matching algorithms and real-time chat.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Matching Algorithm](#matching-algorithm)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### Authentication System
- User signup with comprehensive profile information
- Secure login with email and password
- Optional "Remember Me" functionality
- Profile data stored in MongoDB

### Profile System
- Complete user profiles with:
  - Name, email, location
  - Personal interests (multiple tags)
  - Relationship type preference
  - Account creation timestamp

### AI Matching System
- Intelligent compatibility scoring based on:
  - Matching relationship types (+40 points)
  - Same location (+30 points)
  - Shared interests (+30 points)
- Sorted matches with highest compatibility first
- Real-time match generation

### Dashboard
- Beautiful display of compatible matches
- Match score visualization
- Quick profile previews
- One-click access to chat

### Real-Time Chat System
- Socket.IO powered real-time messaging
- Private chat rooms between users
- Message history stored locally
- Typing indicators (ready to implement)
- Conversation list management

### Responsive Design
- Mobile-first approach
- Works on desktop, tablet, and mobile
- Beautiful gradient UI with smooth animations
- Accessible font sizes and colors

## 🛠 Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and Grid/Flexbox
- **Vanilla JavaScript** - No frameworks, pure JS
- **Socket.IO Client** - Real-time communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Socket.IO** - WebSocket library for real-time chat
- **CORS** - Cross-Origin Resource Sharing

## 📁 Project Structure

```
BondBridge-AI/
│
├── backend/
│   ├── models/
│   │   └── User.js                 # MongoDB User schema
│   ├── routes/
│   │   ├── auth.js                 # Authentication endpoints
│   │   └── match.js                # Matching endpoints
│   ├── server.js                   # Express server setup
│   ├── package.json                # Backend dependencies
│   └── README.md
│
└── frontend/
    ├── index.html                  # Home page
    ├── signup.html                 # Registration page
    ├── login.html                  # Login page
    ├── dashboard.html              # Matches dashboard
    ├── profile.html                # User profile page
    ├── chat.html                   # Real-time chat page
    ├── css/
    │   └── style.css               # Comprehensive styling
    └── js/
        ├── signup.js               # Signup logic
        ├── login.js                # Login logic
        ├── dashboard.js            # Dashboard logic
        ├── chat.js                 # Chat logic
        └── profile.js              # Profile logic
```

## 📋 Prerequisites

Make sure you have installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` & `npm --version`

2. **MongoDB Community Server**
   - Download from: https://www.mongodb.com/try/download/community
   - Verify installation: `mongod --version`
   - Start MongoDB service

3. **Git** (optional, for version control)

4. **Text Editor/IDE** (VS Code recommended)

## 💻 Installation

### Step 1: Download/Clone the Project

```bash
cd c:\Users\DELL\Desktop\New folder
# Or your desired location
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd BondBridge-AI\backend
```

Install backend dependencies:

```bash
npm install
```

This will install:
- express
- mongoose
- socket.io
- cors
- dotenv

Wait for all packages to download and install (1-2 minutes).

### Step 3: Frontend Setup

The frontend requires no installation. All files are ready to use.

## 🚀 Running the Application

### Step 1: Start MongoDB

Before starting the server, ensure MongoDB is running:

**On Windows:**
```bash
# MongoDB should be running as a service. If not, open Command Prompt and run:
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"

# Or if MongoDB is in a different location, adjust the path accordingly
```

Verify MongoDB is running by opening another terminal:
```bash
mongo
# If connection successful, you'll see a MongoDB shell prompt
# Type 'exit' to quit
```

### Step 2: Start the Backend Server

In a terminal/PowerShell window, navigate to the backend folder:

```bash
cd BondBridge-AI\backend
npm start
```

Expected output:
```
✓ Connected to MongoDB
🚀 BondBridge AI Server is running on http://localhost:5000
📊 API Base URL: http://localhost:5000/api
💬 WebSocket running on ws://localhost:5000
```

**Important:** Keep this terminal running!

### Step 3: Start the Frontend

Open a new terminal/PowerShell window and navigate to the project:

```bash
cd BondBridge-AI\frontend
```

Start a local web server. Choose one of these options:

**Option A: Using Python (if installed)**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option B: Using Node.js (http-server)**
```bash
npm install -g http-server
http-server -p 8000
```

**Option C: Using VS Code Live Server**
- Install "Live Server" extension in VS Code
- Right-click on `frontend/index.html`
- Select "Open with Live Server"

### Step 4: Access the Application

Open your web browser and navigate to:

```
http://localhost:8000
```

You should see the BondBridge AI home page! 🎉

## 📖 Usage

### Creating an Account

1. Click "Sign Up" on the home page
2. Fill in your profile:
   - Name
   - Email
   - Password (min 6 characters)
   - Location (City, Country)
   - Interests (comma-separated, e.g., "Reading, Travel, Music")
   - Relationship type (Friend, Mentor, Sister, etc.)
3. Click "Create Account"
4. You'll be redirected to login

### Logging In

1. Enter your email and password
2. Click "Login"
3. Optionally check "Keep me signed in" to save your email
4. You'll be taken to the dashboard

### Browsing Matches

1. On the dashboard, you'll see all compatible matches
2. Each match card shows:
   - Match score (%)
   - Relationship type
   - Location
   - Shared interests (as tags)
3. Click "Chat" to start a conversation
4. Click "Refresh" to reload matches

### Viewing Your Profile

1. Click the 👤 Profile link in the navigation
2. View all your profile information
3. See your interests and relationship type

### Chatting with Matches

1. From the dashboard, click "Chat" on any match
2. Your conversation will open
3. Type messages and press Send
4. Messages are stored locally on your device
5. See all previous conversations in the left sidebar

## 🔌 API Endpoints

### Authentication Routes
(`http://localhost:5000/api/auth/`)

**POST /signup**
- Register a new user
- Body:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "location": "New York, USA",
    "interests": ["Reading", "Travel", "Music"],
    "relationshipType": "friend"
  }
  ```

**POST /login**
- Login user
- Body:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

**GET /profile/:userId**
- Get user profile details
- URL: `/profile/userId123`

### Matching Routes
(`http://localhost:5000/api/match/`)

**GET /findMatches/:userId**
- Get compatible matches for a user
- URL: `/findMatches/userId123`
- Returns:
  ```json
  {
    "success": true,
    "totalMatches": 5,
    "matches": [
      {
        "user": {
          "id": "userId456",
          "name": "Jane Smith",
          "location": "New York, USA",
          "interests": ["Reading", "Yoga"],
          "relationshipType": "friend"
        },
        "score": 90
      }
    ]
  }
  ```

**GET /allUsers**
- Get all users (for debugging)
- Returns list of all registered users

## 🤖 Matching Algorithm

The matching system calculates compatibility scores based on:

1. **Relationship Type Match** (+40 points)
   - User A seeking "Friend" matches perfectly with User B seeking "Friend"

2. **Location Match** (+30 points)
   - Both users in the same city/region

3. **Interest Match** (+30 points)
   - One or more shared interests
   - Case-insensitive matching

**Maximum Possible Score:** 100 points

**Example Calculation:**
- User A: Friend, New York, interests [Reading, Travel, Music]
- User B: Friend, New York, interests [Travel, Photography, Cooking]

Scoring:
- Relationship type: ✓ (40 points)
- Location: ✓ (30 points)
- Interests: ✓ Travel (30 points)
- **Total: 100 points**

## 🐛 Troubleshooting

### "Connection refused" error
**Problem:** Cannot connect to MongoDB
**Solution:**
1. Verify MongoDB is installed
2. Start MongoDB service: `mongod`
3. Check MongoDB is listening on port 27017
4. On Windows, check Service manager for MongoDB service

### "Cannot GET /" error
**Problem:** Frontend not loading
**Solution:**
1. Verify frontend server is running on port 8000
2. Check browser console for errors
3. Verify frontend files exist in `frontend/` folder
4. Try different port: `python -m http.server 8001`

### "Cannot connect to server" in browser console
**Problem:** Socket.IO connection failing
**Solution:**
1. Verify backend is running on port 5000
2. Check output from backend terminal
3. Ensure MongoDB connection is successful
4. Try refreshing browser (Ctrl+F5)

### "Email already registered"
**Problem:** Cannot signup with email
**Solution:**
1. This email is already in the database
2. Try a different email address
3. Or "Forgot Password" feature (not yet implemented)

### Matches not loading
**Problem:** Dashboard shows "No matches found"
**Solution:**
1. Create more test accounts to test matching
2. Ensure your profile has interests
3. Click "Refresh" button
4. Check browser console for API errors

### Chat not working
**Problem:** Messages not sending
**Solution:**
1. Verify backend is running
2. Check browser console for Socket.IO errors
3. Try refreshing the page
4. Ensure both users are logged in (or test with two browsers)

### Port Already in Use
**Problem:** "Address already in use" error
**Solution:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# For port 8000
netstat -ano | findstr :8000
```

## 📱 Browser Compatibility

- Chrome (v90+) ✓
- Firefox (v88+) ✓
- Safari (v14+) ✓
- Edge (v90+) ✓

## 🔒 Security Notes

- Passwords are stored in plain text in this demo (not production-ready)
- For production, use bcryptjs for password hashing
- Implement JWT tokens for session management
- Add input validation and sanitization
- Use HTTPS in production
- Implement rate limiting

## 🚀 Future Enhancements

- User authentication with JWT tokens
- Password hashing with bcryptjs
- Email verification
- Password reset functionality
- User profile images
- Advanced matching filters
- Blocked users list
- Message reactions and typing indicators
- Deploy to cloud (Heroku, AWS, Azure)
- Mobile app version
- Video chat integration
- User verification badges

## 📄 License

MIT License - Feel free to use this project for learning and personal projects

## 👨‍💻 Author Notes

This project was built as hackathon-ready code emphasizing:
- Clean, readable code for beginners
- No external frameworks for learning purposes
- Full CRUD operations
- Real-time communication
- Responsive design
- Production-ready folder structure

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review browser console for errors (F12)
3. Check backend terminal output
4. Review MongoDB connection logs

## 🙏 Acknowledgments

Built with:
- Express.js - For the web framework
- MongoDB - For the database
- Socket.IO - For real-time features
- Tailwind CSS concepts - For design inspiration

---

**Happy coding! 🚀** Start making meaningful connections with BondBridge AI!

