# 🚀 BondBridge AI - Complete Installation & Setup Guide

## What You'll Build

A fully functional, AI-powered global relationship matching web application with:
- ✅ User authentication & profiles
- ✅ AI matching algorithm (100-point compatibility scoring)
- ✅ Real-time chat with Socket.IO
- ✅ Beautiful responsive design
- ✅ MongoDB database
- ✅ Production-ready code structure

**Estimated Time: 15-20 minutes**

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- [ ] **MongoDB Community** (v5.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- [ ] **Git** (optional) - [Download](https://git-scm.com/)
- [ ] **Web Browser** (Chrome, Firefox, Safari, or Edge)
- [ ] **Text Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)
- [ ] **Terminal/PowerShell** Access

### Verify Installations

Open PowerShell and run:

```powershell
# Check Node.js
node --version
npm --version

# Check MongoDB
mongod --version
```

You should see version numbers like:
```
v16.14.2
8.1.2
```

---

## 🎯 Part 1: Download & Extract

### Option A: Using Git (Recommended)

```powershell
cd C:\Users\DELL\Desktop
git clone https://github.com/your-repo/BondBridge-AI.git
cd BondBridge-AI
```

### Option B: Manual Download

1. Download the project files
2. Extract to: `C:\Users\DELL\Desktop\BondBridge-AI`
3. Open that folder in PowerShell

---

## 🎯 Part 2: Database Setup

### Start MongoDB Service

**Windows - Option 1: MongoDB as a Service (Recommended)**

MongoDB should start automatically if installed. Verify it's running:

```powershell
# Check if MongoDB is running
netstat -ano | findstr :27017

# You should see a listening port 27017
```

**Windows - Option 2: Manual Start**

```powershell
# Start MongoDB server
cd "C:\Program Files\MongoDB\Server\7.0\bin"
mongod

# Or if installed elsewhere:
# C:\path\to\mongodb\bin\mongod
```

**Verify MongoDB Connection**

```powershell
# In a new PowerShell window:
mongo

# You should see MongoDB shell prompt (version info)
# Type 'exit' and press Enter to quit
```

✅ MongoDB is ready if port 27017 is listening

---

## 🎯 Part 3: Backend Setup

### Step 1: Navigate to Backend Folder

```powershell
cd C:\Users\DELL\Desktop\BondBridge-AI\backend
```

### Step 2: Install Dependencies

```powershell
npm install
```

**What this does:**
- Downloads Express.js framework
- Downloads Mongoose (MongoDB connector)
- Downloads Socket.IO (real-time chat)
- Downloads CORS (security)
- Creates `node_modules` folder

**Wait 2-3 minutes** for installation to complete.

Expected output:
```
added XXX packages in XXs
```

### Step 3: Create Environment File

```powershell
# Copy .env.example to .env
copy .env.example .env

# Verify .env was created
ls -la .env
```

The `.env` file contains configuration:
- PORT=5000
- MONGODB_URI=mongodb://localhost:27017/bondbridge

### Step 4: Start Backend Server

```powershell
npm start
```

**Expected output:**
```
✓ Connected to MongoDB
🚀 BondBridge AI Server is running on http://localhost:5000
📊 API Base URL: http://localhost:5000/api
💬 WebSocket running on ws://localhost:5000
```

✅ **Backend is running!** Keep this terminal open.

---

## 🎯 Part 4: Frontend Setup

### Step 1: Open New PowerShell Window

Keep the backend running! Open a **new** PowerShell window.

```powershell
cd C:\Users\DELL\Desktop\BondBridge-AI\frontend
```

### Step 2: Choose Your Frontend Server

**Option A: Using Python (Easiest, Most Common)**

```powershell
# Python 3 (most common)
python -m http.server 8000

# If Python 3 doesn't work, try Python 2:
# python -m SimpleHTTPServer 8000
```

**Option B: Using Node.js**

```powershell
npm install -g http-server
http-server -p 8000
```

**Option C: Using VS Code Live Server**

1. Install "Live Server" extension in VS Code
2. Right-click on `frontend/index.html`
3. Select "Open with Live Server"

### Expected Output

```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

✅ **Frontend server is running!**

---

## 🎯 Part 5: Access the Application

### Open Your Browser

Navigate to:

```
http://localhost:8000
```

You should see:
- 🌍 BondBridge AI logo
- Hero section
- Features section
- Navigation menu

### Test Navigation

Click on:
- ✅ "Sign Up" → Should load signup page
- ✅ "Login" → Should load login page
- ✅ "Home" → Should return to homepage

---

## 🎯 Part 6: Create Test Accounts

### Create First Account

1. Click "Sign Up"
2. Fill in the form:
   ```
   Name:             John Doe
   Email:            john@example.com
   Password:         password123
   Location:         New York, USA
   Interests:        Reading, Travel, Music
   Relationship:     Friend
   ```
3. Click "Create Account"
4. You'll see success message
5. Redirected to login page

### Login with First Account

1. Enter:
   ```
   Email:    john@example.com
   Password: password123
   ```
2. Click "Login"
3. You'll be taken to Dashboard

### First Login Experience

On dashboard:
- You'll see greeting: "Welcome back, John Doe! 👋"
- Message: "No matches found yet"
- This is normal! You need other users to match

### Create Second Account

1. Open **new incognito/private browser window**
2. Go to `http://localhost:8000`
3. Click "Sign Up"
4. Fill in:
   ```
   Name:             Jane Smith
   Email:            jane@example.com
   Password:         password123
   Location:         New York, USA
   Interests:        Travel, Photography
   Relationship:     Friend
   ```
5. Click "Create Account"
6. Login with Jane's account

### Check Matches

While logged in as Jane:
1. Go to Dashboard
2. You should now see "John Doe" as a match
3. Match score should be **90%**:
   - Same relationship type (Friend) = +40
   - Same location (New York) = +30
   - Shared interest (Travel) = +30
   - **Total: 90%**

---

## 🎯 Part 7: Test Real-Time Chat

### Setup Two Browser Windows

**Window 1:** Logged in as John
**Window 2:** Logged in as Jane (can be incognito)

### Start Conversation (As John)

1. Go to Dashboard
2. Find Jane's match card
3. Click "💬 Chat" button
4. Chat window opens

### Open Conversation (As Jane)

1. Go to Dashboard
2. Find John's match card
3. Click "💬 Chat" button
4. Chat window opens

### Send Messages

1. In John's window: Type "Hello Jane!" → Click Send
2. Message appears instantly in Jane's window ✨
3. In Jane's window: Type "Hi John!" → Click Send
4. Message appears instantly in John's window ✨

**Real-time communication working!** 🎉

---

## 🎯 Part 8: Explore All Features

### User Profile
- Click "👤 Profile" in navigation
- See all your profile information
- View interests as tags
- See join date

### View Other Profile
- From Dashboard, click "👁️ View" on any match
- See their profile details

### Refresh Matches
- Click "🔄 Refresh" button on Dashboard
- Matches will reload

### Logout
- Click "🚪 Logout" in navigation
- You'll be logged out
- Redirected to home page

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Backend runs without errors
- [ ] Frontend loads in browser
- [ ] Can access http://localhost:8000
- [ ] Can create user account
- [ ] Can login with created account
- [ ] Dashboard loads after login
- [ ] Can view profile information
- [ ] Can see matches with correct scores
- [ ] Can send chat messages
- [ ] Can switch between pages
- [ ] Can logout
- [ ] Responsive design works on mobile

---

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"

**Problem:** Backend shows MongoDB connection error

**Solutions:**
```powershell
# 1. Check if MongoDB is running
netstat -ano | findstr :27017

# 2. If not, start MongoDB
mongod

# 3. Verify MongoDB service is running
Get-Service MongoDB

# 4. Manual restart
net stop MongoDB
net start MongoDB
```

### "Port 5000 already in use"

**Problem:** Backend fails to start

```powershell
# 1. Find process using port 5000
netstat -ano | findstr :5000

# 2. Kill the process (replace PID)
taskkill /PID <PID> /F

# 3. Restart backend
npm start
```

### "Cannot GET /" on localhost:8000

**Problem:** Frontend server not running

```powershell
# 1. Verify you're in frontend folder
cd BondBridge-AI\frontend

# 2. Start server
python -m http.server 8000

# 3. Try different port if needed
python -m http.server 8001
# Then visit http://localhost:8001
```

### "No matches found"

**Problem:** Matching not working

```
✓ This is NORMAL with only one account
✓ Create at least 2 accounts to test matching
✓ Make sure they have:
  - Same relationship type
  - Same or similar location
  - At least one shared interest
```

### Chat messages not sending

**Problem:** Real-time chat not working

```powershell
# 1. Verify backend is running
# 2. Check terminal for Socket.IO errors
# 3. Refresh browser (Ctrl+F5)
# 4. Check browser console (F12)
# 5. Look for WebSocket connection errors
```

### "Email already registered"

**Problem:** Cannot create account with same email

```
✓ Each account needs unique email
✓ Try: john1@example.com, john2@example.com, etc.
✓ Or delete database and start fresh (see below)
```

### Reset Everything

If you want to start fresh:

```powershell
# 1. Stop backend (Ctrl+C in backend terminal)
# 2. Delete MongoDB database
mongo
use bondbridge
db.users.deleteMany({})
exit

# 3. Clear browser storage
# Open DevTools (F12) → Application → Storage → Delete All

# 4. Restart backend
npm start

# 5. Refresh browser
```

---

## 📞 Keep Running

After setup, keep these running:

| Component | Terminal | Command | Port |
|-----------|----------|---------|------|
| MongoDB | Terminal 1 | `mongod` | 27017 |
| Backend | Terminal 2 | `npm start` | 5000 |
| Frontend | Terminal 3 | `python -m http.server 8000` | 8000 |

---

## 🎓 Next Steps

### Explore the Code

1. Open project in VS Code
2. Read comments in code
3. Try modifying:
   - Colors in `css/style.css`
   - Matching algorithm in `backend/routes/match.js`
   - Chat features in `frontend/js/chat.js`

### Deploy to Production

When ready to deploy:
1. Read `README.md` deployment section
2. Use platforms like Heroku, Vercel, or AWS
3. Connect to MongoDB Atlas (cloud)

### Add More Features

Try implementing:
- User profile pictures
- Password reset email
- Admin dashboard
- Advanced search filters
- Typing indicators in chat

---

## 📖 Documentation

After installation, read these:

1. **README.md** - Full documentation and API reference
2. **QUICK_START.md** - Quick commands reference
3. **TEST_USERS.md** - Pre-made test accounts
4. **PROJECT_SUMMARY.md** - Complete project overview

---

## 🎉 Success!

If you can:
1. ✅ See the BondBridge AI homepage
2. ✅ Create accounts
3. ✅ Login successfully
4. ✅ View matches
5. ✅ Send chat messages
6. ✅ See messages in real-time

**Then you have successfully installed BondBridge AI!**

---

## 💡 Tips

| Tip | Benefit |
|-----|---------|
| Open 3 terminals | Keep all services running |
| Use incognito window | Test with multiple users |
| Press F12 | Debug and see errors |
| Check terminal output | See API calls and errors |
| Use DevTools Network tab | Monitor Socket.IO messages |

---

## 🆘 Need Help?

1. **Read the documentation**
   - README.md (comprehensive)
   - QUICK_START.md (quick reference)
   - TEST_USERS.md (test accounts)

2. **Check terminal output**
   - Backend terminal shows API logs
   - Frontend terminal shows server status
   - Look for error messages

3. **Check browser console**
   - Press F12 to open DevTools
   - Go to Console tab
   - Look for red error messages

4. **Verify services**
   - Is MongoDB running? Check terminal
   - Is backend running on :5000? Check terminal
   - Is frontend running on :8000? Check terminal

---

**You're all set!** 🚀

Enjoy building with BondBridge AI!

