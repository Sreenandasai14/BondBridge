# Test User Guide - BondBridge AI

Create these test accounts to fully explore BondBridge AI features.

## Test Account 1: Tech Enthusiast
```
Name:             Alex Johnson
Email:            alex@example.com
Password:         password123
Location:         San Francisco, USA
Interests:        Technology, Programming, Gaming, Coffee
Relationship Type: Friend
```

**Why**: Tech-focused profile with multiple interests. Good for testing matching algorithm.

---

## Test Account 2: Travel Lover
```
Name:             Sarah Williams
Email:            sarah@example.com
Password:         password123
Location:         San Francisco, USA
Interests:        Travel, Photography, Cooking, Hiking
Relationship Type: Friend
```

**Why**: Located in same city as Alex. Shares "Travel" interest. Should match well (90% compatibility).

---

## Test Account 3: Mentor Profile
```
Name:             Dr. Michael Chen
Email:            michael@example.com
Password:         password123
Location:         San Francisco, USA
Interests:        Education, Mentoring, Business, Leadership
Relationship Type: Mentor
```

**Why**: Different relationship type. Good for testing filter by relationship.

---

## Test Account 4: Different Location
```
Name:             Emma Davis
Email:            emma@example.com
Password:         password123
Location:         Austin, Texas
Interests:        Music, Art, Technology, Coffee
Relationship Type: Friend
```

**Why**: Different location but shared interests with Alex. Tests compatibility without location match.

---

## Test Account 5: Limited Interests
```
Name:             James Wilson
Email:            james@example.com
Password:         password123
Location:         New York, USA
Interests:        Reading, Writing
Relationship Type: Friend
```

**Why**: Few shared interests. Test lower match scores.

---

## Testing Scenarios

### Scenario 1: High Compatibility Match
1. Login as **Alex** (San Francisco)
2. Go to Dashboard
3. You should see **Sarah** with ~90% match score
   - ✓ Same relationship type (Friend) = +40
   - ✓ Same location (San Francisco) = +30
   - ✓ Shared interest (Travel) = +30
   - **Total: 90%**

### Scenario 2: Different Relationship Type
1. Login as **Alex**
2. Go to Dashboard
3. See **Michael** with ~60% match score
   - ✓ Same location = +30
   - ✓ Shared interest (Coffee) = +30
   - ✗ Different relationship type = +0
   - **Total: 60%**

### Scenario 3: Different Location, Shared Interest
1. Login as **Alex**
2. Go to Dashboard
3. See **Emma** with ~70% match score
   - ✓ Same relationship type = +40
   - ✗ Different location = +0
   - ✓ Shared interests (Technology, Coffee) = +30
   - **Total: 70%**

### Scenario 4: Test Chat
1. Login as **Alex**
2. Click "Chat" on Sarah's profile
3. Open new tab/incognito window
4. Login as **Sarah**
5. Go to Chat section
6. Click on Alex to open conversation
7. Send messages between accounts

### Scenario 5: Test Profile View
1. Login as **Alex**
2. Click "👤 Profile" in navigation
3. View all your profile information
4. Verify interests are displayed as tags
5. Check timestamp shows correct date

## Matching Score Breakdown

### Maximum Scores (100%)
- Relationship Type Match: 40%
- Location Match: 30%
- Interest Match: 30%

### Score Examples

| Scenario | Rel Type | Location | Interests | Score |
|----------|----------|----------|-----------|-------|
| Perfect match | ✓ | ✓ | ✓ | 100% |
| Same type & location | ✓ | ✓ | ✗ | 70% |
| Same type & interest | ✓ | ✗ | ✓ | 70% |
| Same location & interest | ✗ | ✓ | ✓ | 60% |
| Only same type | ✓ | ✗ | ✗ | 40% |
| Only same location | ✗ | ✓ | ✗ | 30% |
| Only shared interest | ✗ | ✗ | ✓ | 30% |
| No match | ✗ | ✗ | ✗ | 0% |

## Testing Tips

### ✓ Best Practices
- Use real-looking emails for testing
- Test with different browsers for simultaneous logins
- Check browser console (F12) for any JavaScript errors
- Monitor backend console for server logs
- Use browser DevTools to inspect network requests

### ✗ Avoid
- Using same email for multiple accounts
- Closing browser before logout (won't clear session)
- Testing with same location but expect location mismatch
- Creating accounts with no interests

## Reset Test Data

If you want to start fresh:

### Option 1: Delete MongoDB Database
```powershell
mongo
use bondbridge
db.users.deleteMany({})
exit
```

### Option 2: Delete Browser Storage
1. Open DevTools (F12)
2. Go to Application tab
3. Click Local Storage
4. Right-click and Delete all local storage

## Advanced Testing

### Test Matching Algorithm
1. Create user with interests: ["Music", "Art", "Travel"]
2. Create another with: ["Music", "Art", "Reading"]
3. They should match on 2 interests

### Test Real-Time Chat
1. Open chat between two users
2. Open browser DevTools (F12)
3. Go to Network tab
4. Send message and observe WebSocket frames
5. You should see "send-message" and "receive-message" events

### Test Mobile Responsiveness
1. Open application in desktop browser
2. Press F12 to open DevTools
3. Click device toolbar (or Ctrl+Shift+M)
4. Test on different screen sizes
5. Verify UI adapts properly

## Performance Testing

### Load Multiple Users
1. Create 10+ test accounts
2. Time how long matching takes
3. With ~100 users, matching should be instant
4. Check backend console for performance

### Check Browser Performance
1. Press F12
2. Go to Performance tab
3. Click Record
4. Load dashboard
5. Stop recording
6. Check load times and any bottlenecks

## Troubleshooting Tests

### Test Fails With 404 Error
- Verify backend is running on port 5000
- Check MongoDB connection in terminal
- Try creating new user first

### Chat Messages Not Sending
- Verify WebSocket connection in DevTools
- Check backend console for Socket.IO errors
- Try refreshing page

### No Matches Found
- Verify you created multiple accounts
- Check accounts have same/similar location
- Ensure they have at least one interest in common

---

**Pro Tip:** Keep terminal open while testing to see real-time logs of API calls and Socket.IO connections!

