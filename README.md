# Task Management System - Complete Setup Guide

A full-stack Task Management application built with React.js, Node.js/Express, and MongoDB.

## 📋 Table of Contents

1. [Project Structure](#project-structure)
2. [Prerequisites](#prerequisites)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Database Setup](#database-setup)
6. [Running the Application](#running-the-application)
7. [API Endpoints](#api-endpoints)
8. [Features](#features)
9. [Troubleshooting](#troubleshooting)

---

## 📁 Project Structure

```
task-management-system/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── taskController.js    # Task CRUD operations
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Task.js              # Task schema
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication routes
│   │   └── taskRoutes.js        # Task routes
│   ├── .env.example             # Environment variables template
│   ├── .gitignore               # Git ignore file
│   ├── package.json             # Backend dependencies
│   └── server.js                # Main server file
│
└── frontend/
    ├── public/
    │   └── index.html           # Main HTML file
    ├── src/
    │   ├── components/
    │   │   ├── Login.js         # Login component
    │   │   ├── Signup.js        # Signup component
    │   │   ├── TaskForm.js      # Task form component
    │   │   ├── TaskItem.js      # Individual task component
    │   │   ├── TaskList.js      # Tasks list component
    │   │   ├── Navbar.js        # Navigation bar
    │   │   └── ProtectedRoute.js # Route protection
    │   ├── pages/
    │   │   └── Dashboard.js     # Main dashboard page
    │   ├── styles/
    │   │   ├── index.css        # Global styles
    │   │   ├── auth.css         # Authentication styles
    │   │   ├── taskform.css     # Task form styles
    │   │   ├── taskitem.css     # Task item styles
    │   │   ├── tasklist.css     # Task list styles
    │   │   └── navbar.css       # Navbar styles
    │   ├── utils/
    │   │   ├── api.js           # API client configuration
    │   │   ├── auth.js          # Auth utilities
    │   │   └── toast.js         # Toast notification utility
    │   ├── App.js               # Main App component
    │   └── index.js             # React entry point
    ├── .env.example             # Environment variables template
    ├── .gitignore               # Git ignore file
    └── package.json             # Frontend dependencies
```

---

## 📌 Prerequisites

Before you start, make sure you have:

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **npm** or **yarn** package manager
3. **MongoDB** (Local or MongoDB Atlas) - [Setup Guide](https://www.mongodb.com/)
4. **Git** - [Download](https://git-scm.com/)
5. **Code Editor** - VS Code recommended

### Verify installations:
```bash
node --version
npm --version
```

---

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd task-management-system/backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- express-validator
- nodemon (dev dependency)

### Step 3: Create .env File
Copy `.env.example` to `.env` and update values:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` file with your configuration:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/task-management

# OR if using MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-management?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_use_a_long_random_string
JWT_EXPIRE=7d

# CORS Configuration
CLIENT_URL=http://localhost:3000
```

### Step 4: Start Backend Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
MongoDB Connected: localhost:27017
Server is running on port 5000
```

✅ Backend is running at: `http://localhost:5000`

---

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd task-management-system/frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- react
- react-dom
- react-router-dom
- axios

### Step 3: Create .env File
Copy `.env.example` to `.env`:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` file:

```env
# Frontend Configuration
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4: Start Frontend Development Server
```bash
npm start
```

The application will automatically open at: `http://localhost:3000`

---

## 🗄️ Database Setup

### Option 1: Local MongoDB

#### Install MongoDB on Windows:
1. Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the steps
3. MongoDB will run as a service on port 27017

#### Verify MongoDB is running:
```bash
# Windows - Check if service is running
Get-Service MongoDB

# Or start MongoDB
mongod
```

#### Use in .env:
```env
MONGODB_URI=mongodb://localhost:27017/task-management
```

### Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Create database credentials
5. Get the connection string
6. Use in .env:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-management?retryWrites=true&w=majority
```

---

## 🚀 Running the Application

### Method 1: Using Two Terminal Windows (Recommended)

**Terminal 1 - Backend:**
```bash
cd task-management-system/backend
npm run dev
# Wait until you see "Server is running on port 5000"
```

**Terminal 2 - Frontend:**
```bash
cd task-management-system/frontend
npm start
# Wait until browser opens at localhost:3000
```

### Method 2: Using npm-run-all (Windows)

From root directory, install globally:
```bash
npm install -g npm-run-all
```

Then run both from root:
```bash
npm-run-all --parallel "cd backend && npm run dev" "cd frontend && npm start"
```

---

## 📡 API Endpoints

### Authentication Endpoints

#### 1. **Signup**
```
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### 2. **Login**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### 3. **Get Current User**
```
GET /api/auth/me
Authorization: Bearer jwt_token_here

Response:
{
  "success": true,
  "user": { ... }
}
```

### Task Endpoints (All require JWT token)

#### 4. **Get All Tasks**
```
GET /api/tasks
Authorization: Bearer jwt_token_here

Query Parameters (optional):
?status=pending       # Filter by status (pending/completed)
?priority=high        # Filter by priority (low/medium/high)

Response:
{
  "success": true,
  "count": 5,
  "tasks": [ ... ]
}
```

#### 5. **Get Single Task**
```
GET /api/tasks/:taskId
Authorization: Bearer jwt_token_here

Response:
{
  "success": true,
  "task": { ... }
}
```

#### 6. **Create Task**
```
POST /api/tasks
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the system design project",
  "deadline": "2024-05-30",
  "priority": "high"
}

Response:
{
  "success": true,
  "message": "Task created successfully",
  "task": { ... }
}
```

#### 7. **Update Task**
```
PUT /api/tasks/:taskId
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "completed",
  "deadline": "2024-05-30",
  "priority": "medium"
}

Response:
{
  "success": true,
  "message": "Task updated successfully",
  "task": { ... }
}
```

#### 8. **Delete Task**
```
DELETE /api/tasks/:taskId
Authorization: Bearer jwt_token_here

Response:
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## ✨ Features Implemented

### ✅ Authentication
- [x] Signup with name, email, password
- [x] Login with email and password
- [x] JWT token-based authentication
- [x] Password hashing with bcryptjs
- [x] Protected routes
- [x] Logout functionality

### ✅ Task Management
- [x] Create tasks with title and optional description
- [x] Update task details
- [x] Delete tasks
- [x] Mark tasks as completed/pending
- [x] Set task deadline
- [x] Set priority level (low/medium/high)
- [x] View all tasks created by user

### ✅ Filtering & Search
- [x] Filter tasks by status (All/Pending/Completed)
- [x] Filter by priority
- [x] Sort by creation date

### ✅ UI/UX Features
- [x] Responsive design (mobile, tablet, desktop)
- [x] Modern UI with gradient backgrounds
- [x] Toast notifications for user feedback
- [x] Loading states during API calls
- [x] Form validation
- [x] Error handling
- [x] Clean and intuitive navigation

### ✅ Database
- [x] MongoDB with Mongoose
- [x] User model with email validation
- [x] Task model with all required fields
- [x] User-Task relationship
- [x] Timestamps for all records

---

## 🧪 Testing the Application

### 1. **Create Account**
- Go to `http://localhost:3000/signup`
- Fill in name, email, and password
- Click "Sign Up"

### 2. **Login**
- Go to `http://localhost:3000/login`
- Enter your email and password
- Click "Login"

### 3. **Create Tasks**
- Click "+ New Task" button
- Fill in task details
- Click "Create Task"

### 4. **Manage Tasks**
- Mark tasks as completed by clicking the checkbox
- Edit tasks by clicking the "Edit" button
- Delete tasks by clicking the "Delete" button
- Filter tasks using the filter buttons

### 5. **Test API with Postman/Insomnia**
- Import the endpoints listed in [API Endpoints](#-api-endpoints)
- Test each endpoint with sample data

---

## ❌ Troubleshooting

### Issue: MongoDB Connection Error
**Solution:**
- Verify MongoDB is running: `mongod`
- Check connection string in `.env`
- For Atlas, ensure IP whitelist includes your IP

### Issue: "Cannot find module" error
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 5000 or 3000 already in use
**Solution:**
```bash
# Change PORT in .env or terminal:
PORT=5001 npm run dev    # Backend

# For frontend, it will ask to use another port
```

### Issue: CORS error
**Solution:**
- Verify `CLIENT_URL` in backend `.env` matches frontend URL
- Check `REACT_APP_API_URL` in frontend `.env`

### Issue: JWT token not working
**Solution:**
- Clear localStorage in browser DevTools
- Logout and login again
- Verify `JWT_SECRET` is set in `.env`

### Issue: Frontend can't connect to backend
**Solution:**
```bash
# Ensure backend is running on port 5000
# Verify API URL in frontend .env:
REACT_APP_API_URL=http://localhost:5000/api

# Hard refresh browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
```

---

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: Full layout with sidebar
- **Tablet**: Optimized grid layout
- **Mobile**: Single column stack with mobile-friendly buttons

---

## 🔐 Security Features

- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ JWT token authentication
- ✅ Protected routes on frontend and backend
- ✅ Input validation on both client and server
- ✅ CORS enabled for secure cross-origin requests
- ✅ Environment variables for sensitive data

---

## 🎓 Project for College Submission

This project includes:
- ✅ Complete working code (no incomplete parts)
- ✅ Clear project structure
- ✅ Comprehensive documentation
- ✅ Error handling
- ✅ Form validation
- ✅ Responsive UI
- ✅ All required features implemented
- ✅ Bonus features (priority levels, filters)
- ✅ Professional code quality

---

## 📞 Support

If you encounter issues:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Verify all prerequisites are installed
3. Ensure both `.env` files are configured correctly
4. Check console logs in both terminal and browser DevTools

---

## 📝 License

This project is created for educational purposes.

---

**Happy Task Managing! 📝✨**
