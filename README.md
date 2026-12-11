# 🎓 Student Task Manager

A full-stack web application designed to help students manage their academic tasks, organize deadlines, and track their progress efficiently.

## 🚀 About the Project

Student Task Manager is a web-based application where students can add, view, update, and delete their academic tasks.

The application uses a frontend built with HTML, CSS, and JavaScript, a backend powered by Node.js and Express.js, and MongoDB Atlas for persistent data storage.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and responsive user interface |
| JavaScript | Frontend functionality and API communication |
| Node.js | Server-side JavaScript runtime |
| Express.js | Backend framework and REST APIs |
| MongoDB Atlas | Cloud database for storing tasks |
| Mongoose | MongoDB object modelling and database operations |
| Git & GitHub | Version control and project hosting |

## ✨ Features

- ➕ Add new academic tasks.
- 📋 View all tasks.
- ✅ Mark tasks as completed or pending.
- 🗑️ Delete tasks.
- 📊 Track total, pending, and completed tasks.
- 💾 Store tasks permanently in MongoDB Atlas.

## 🏗️ Project Architecture

```text
Frontend (HTML, CSS, JavaScript)
              |
              | HTTP Requests (Fetch API)
              |
Backend (Node.js + Express.js)
              |
              | Mongoose
              |
Database (MongoDB Atlas)
```

## 📁 Project Structure

```text
Student_task_manager/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
└── README.md
```

## 🔌 API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd Student_task_manager
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder and add:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Use your own MongoDB Atlas connection string. Never upload your actual `.env` file.

### 5. Start the backend server

```bash
node server.js
```

### 6. Run the frontend

Open `frontend/index.html` using the VS Code Live Server extension.

## 🔮 Future Improvements

- User registration and login.
- Individual task management for each student.
- Task search and filtering.
- Task priority levels.
- Deadline reminders.
- Deployment and online access.

## 👩‍💻 Author

Developed as a learning project to explore full-stack web development, REST APIs, and database integration.

**Project:** Student Task Manager