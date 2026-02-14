# Quick Start Guide - BondBridge AI

## ⚡ 5-Minute Setup

### Prerequisites
- Node.js installed
- MongoDB running
- PowerShell/Terminal

### Step 1: Install Backend Dependencies (60 seconds)

```powershell
cd BondBridge-AI\backend
npm install
```

### Step 2: Verify MongoDB is Running

```powershell
mongo
# You should see: MongoDB shell version v7.0.0
# Type: exit
```

### Step 3: Start Backend Server

```powershell
# In the backend folder
npm start

# Expected: 🚀 BondBridge AI Server is running on http://localhost:5000
```

### Step 4: Start Frontend (New Terminal)

```powershell
cd BondBridge-AI\frontend
python -m http.server 8000

# Or use:
# npm install -g http-server
# http-server -p 8000
```

### Step 5: Open Browser

Navigate to: `http://localhost:8000`

## 🎮 Test the Application

1. **Signup**
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Location: New York, USA
   - Interests: Reading, Travel, Music
   - Relationship: Friend

2. **Create Second Account** (in another browser tab/window)
   - Name: Jane Smith
   - Email: jane@example.com
   - Password: password123
   - Location: New York, USA
   - Interests: Travel, Photography
   - Relationship: Friend

3. **View Matches**
   - Login as John
   - Go to Dashboard
   - You should see Jane as a match (90% score)

4. **Chat**
   - Click "Chat" on Jane's profile
   - Open Jane's account in another browser
   - Go to Chat section
   - Send messages back and forth!

## 📁 Key Files to Know

| File | Purpose |
|------|---------|
| `backend/server.js` | Main server entry point |
| `backend/models/User.js` | MongoDB user schema |
| `backend/routes/auth.js` | Login/Signup endpoints |
| `backend/routes/match.js` | Matching algorithm |
| `frontend/index.html` | Home page |
| `frontend/dashboard.html` | View matches |
| `frontend/chat.html` | Real-time chat |
| `frontend/css/style.css` | All styling |

## 🔧 Debugging Tips

### Check if Backend is Running
```powershell
# Port 5000 should be listening
netstat -ano | findstr :5000
```

### Check if Frontend is Running
```powershell
# Port 8000 should be listening
netstat -ano | findstr :8000
```

### View MongoDB Logs
```powershell
mongo
show dbs
use bondbridge
db.users.find()
```

## 💡 Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot connect to MongoDB" | Run `mongod` in terminal |
| "Port 5000 already in use" | Kill process or use different port |
| "No matches found" | Create more test accounts |
| "Chat not working" | Refresh browser page |

## 🎓 Learning Points

This project teaches:
- ✓ RESTful APIs with Express
- ✓ MongoDB and Mongoose
- ✓ Real-time communication with Socket.IO
- ✓ Frontend state management with localStorage
- ✓ Responsive CSS design
- ✓ Client-server architecture
- ✓ Authentication basics
- ✓ Algorithm implementation (matching)

## 📞 Need Help?

1. Check terminal output for errors
2. Open browser DevTools (F12) and check Console tab
3. Review MongoDB logs
4. Restart all services
5. Check README.md for detailed troubleshooting

---

**Ready to code? Let's build! 🚀**

