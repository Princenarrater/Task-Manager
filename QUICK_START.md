# 🚀 Quick Start Guide

Get your Task Management System running in 5 minutes!

---

## ⚡ Prerequisites

- Node.js installed ([Download](https://nodejs.org/))
- MongoDB running locally OR MongoDB Atlas account
- Code editor (VS Code)

---

## 1️⃣ Backend Setup (5 minutes)

```bash
# Navigate to backend
cd task-management-system/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/task-management

# Start backend
npm run dev

# ✅ You should see:
# MongoDB Connected: localhost:27017
# Server is running on port 5000
```

---

## 2️⃣ Frontend Setup (5 minutes)

**Open a NEW terminal**

```bash
# Navigate to frontend
cd task-management-system/frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start frontend
npm start

# ✅ Browser will open at http://localhost:3000
```

---

## 3️⃣ Test the Application

1. **Create Account**: Go to Signup page, fill form, click "Sign Up"
2. **Login**: Use your credentials to login
3. **Create Task**: Click "+ New Task" button
4. **Manage Tasks**: Edit, delete, or mark tasks as complete
5. **Filter Tasks**: Use filter buttons (All/Pending/Completed)

---

## 📋 Environment Setup

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/task-management
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB error | Make sure `mongod` is running |
| Port already in use | Change PORT in backend .env |
| Can't connect to API | Check REACT_APP_API_URL matches backend URL |
| CORS error | Verify CLIENT_URL in backend .env |

---

## 📁 File Structure

```
task-management-system/
├── backend/     (Express server + MongoDB)
├── frontend/    (React app)
└── README.md    (Full documentation)
```

---

## 🎯 Next Steps

1. Explore the codebase
2. Try all features (Create, Read, Update, Delete)
3. Test authentication flow
4. Customize styling if needed
5. Deploy when ready!

---

**Need help? Check the full README.md file! 📚**
