# ✅ Installation Checklist

Use this checklist to verify everything is set up correctly.

---

## 📋 Pre-Installation

- [ ] Node.js v14+ installed
- [ ] npm or yarn installed  
- [ ] MongoDB installed (local) OR MongoDB Atlas account created
- [ ] Code editor (VS Code) installed
- [ ] Git installed

**Verify with commands:**
```bash
node --version    # Should be v14 or higher
npm --version     # Should be 6.0 or higher
```

---

## 🔧 Backend Installation

- [ ] Cloned or extracted project
- [ ] Navigated to `backend` folder
- [ ] Ran `npm install`
- [ ] Created `.env` file from `.env.example`
- [ ] Added MongoDB URI to `.env`
- [ ] Added JWT_SECRET to `.env`
- [ ] Ran `npm run dev`
- [ ] See "Server is running on port 5000"
- [ ] See "MongoDB Connected" message

**Verification:**
```bash
# Should show no errors
npm run dev
```

---

## 🎨 Frontend Installation

- [ ] Navigated to `frontend` folder
- [ ] Ran `npm install`
- [ ] Created `.env` file from `.env.example`
- [ ] Set REACT_APP_API_URL correctly
- [ ] Ran `npm start`
- [ ] Browser opened at http://localhost:3000
- [ ] No red errors in console

**Verification:**
```bash
npm start
# Should compile without errors
```

---

## 🗄️ Database Configuration

### For Local MongoDB:
- [ ] MongoDB service is running
- [ ] Connection string is: `mongodb://localhost:27017/task-management`
- [ ] Backend connects successfully

### For MongoDB Atlas:
- [ ] Account created and cluster setup
- [ ] Database user created
- [ ] IP whitelist configured
- [ ] Connection string format: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`
- [ ] Connection string added to `.env`

---

## 🔐 Security Setup

- [ ] JWT_SECRET changed from default value
- [ ] JWT_SECRET is long and random (at least 32 characters)
- [ ] Client URL (REACT_APP_API_URL) is correct
- [ ] Backend PORT (5000) and Frontend PORT (3000) are available

---

## ✨ Features Verification

### Authentication
- [ ] Can sign up with new account
- [ ] Can login with credentials
- [ ] Token is stored in localStorage
- [ ] Can logout successfully

### Task Management
- [ ] Can create a new task
- [ ] Can view all tasks
- [ ] Can edit existing task
- [ ] Can delete a task
- [ ] Can mark task as completed/pending
- [ ] Task title is required
- [ ] Deadline is optional but works

### Filtering
- [ ] Can filter by "All Tasks"
- [ ] Can filter by "Pending"
- [ ] Can filter by "Completed"
- [ ] Priority badges show correctly

### UI/UX
- [ ] Pages are responsive (mobile view)
- [ ] No console errors
- [ ] Toast notifications appear
- [ ] Loading states work
- [ ] Navigation works correctly

---

## 🧪 API Testing

Test with Postman/Insomnia:

- [ ] POST /api/auth/signup - Works
- [ ] POST /api/auth/login - Returns token
- [ ] GET /api/auth/me - Works with token
- [ ] GET /api/tasks - Returns all tasks
- [ ] POST /api/tasks - Creates new task
- [ ] PUT /api/tasks/:id - Updates task
- [ ] DELETE /api/tasks/:id - Deletes task

---

## 📦 Folder Structure Verification

Backend:
```
backend/
├── config/database.js       ✓
├── models/User.js           ✓
├── models/Task.js           ✓
├── controllers/             ✓
├── routes/                  ✓
├── middleware/auth.js       ✓
├── server.js                ✓
├── package.json             ✓
├── .env                     ✓
└── .env.example             ✓
```

Frontend:
```
frontend/
├── src/
│   ├── components/          ✓
│   ├── pages/               ✓
│   ├── styles/              ✓
│   ├── utils/               ✓
│   ├── App.js               ✓
│   └── index.js             ✓
├── public/index.html        ✓
├── package.json             ✓
├── .env                     ✓
└── .env.example             ✓
```

---

## 🎯 Deployment Ready

- [ ] All features tested and working
- [ ] No console errors
- [ ] Code is clean and commented
- [ ] Documentation is complete
- [ ] Project ready for college submission

---

## 💡 Performance Checklist

- [ ] Backend responds quickly (< 200ms)
- [ ] Frontend loads in < 3 seconds
- [ ] No memory leaks in browser console
- [ ] Database queries are efficient

---

## 📝 Documentation Checklist

- [ ] README.md is complete
- [ ] QUICK_START.md is ready
- [ ] Code comments are added
- [ ] API endpoints are documented
- [ ] Project structure is clear

---

## 🚀 Final Steps

Before submitting:

1. [ ] Clean up any unused code
2. [ ] Remove console.log statements (optional)
3. [ ] Test on different browsers
4. [ ] Test on mobile devices
5. [ ] Create backup of project
6. [ ] Create ZIP file for submission
7. [ ] Write down any special instructions
8. [ ] Test one final time before submission

---

## 📞 Common Issues & Fixes

### MongoDB Connection Fails
```bash
# Start MongoDB manually
mongod

# Or check if running as service
Get-Service MongoDB  # Windows
```

### Port Already in Use
```bash
# Use different port
PORT=5001 npm run dev
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues
- Check `CLIENT_URL` in backend .env
- Verify `REACT_APP_API_URL` in frontend .env

---

## ✅ Ready to Submit!

If all checkboxes are marked, your project is ready for college submission.

**Good luck! 🎓✨**
