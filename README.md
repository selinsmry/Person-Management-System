# 👤 Person Management System

A modern full-stack web application for managing person contacts with CRUD operations, built with React, Node.js, PostgreSQL, and Docker.

## 📋 Table of Contents
- [Features](#features)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup & Installation](#setup--installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Usage & Screenshots](#usage--screenshots)

---

## ✨ Features

- ✅ **Add New Contacts** - Create new person entries with name and email
- 👁️ **View All Contacts** - Display all stored contacts in a beautiful list format
- ✏️ **Edit Contacts** - Update existing contact information
- 🗑️ **Delete Contacts** - Remove contacts with confirmation
- 🔍 **Email Validation** - Automatic email format validation
- 📊 **Contact Counter** - See the total number of contacts at a glance
- 💾 **Persistent Storage** - Data stored in PostgreSQL database
- 🎨 **Modern UI** - Responsive, beautiful interface with smooth animations

---

## 🛠️ Technologies

### Frontend
- **React** - UI library with hooks
- **Vite** - Build tool for fast development
- **CSS3** - Modern styling with gradients and animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Database
- **PostgreSQL** - Relational database
- **Docker** - Containerization

### DevOps
- **Docker** - Container platform
- **Docker Compose** - Multi-container orchestration

---

## 📁 Project Structure

```
person-app/
├── docker-compose.yml          # Docker services configuration
├── README.md                   # Project documentation
│
├── backend/                    # Node.js/Express API
│   ├── Dockerfile
│   ├── package.json
│   ├── .env                    # Environment variables
│   └── src/
│       ├── index.js            # Server entry point
│       ├── db.js               # Database connection
│       └── routes/
│           └── people.js       # API routes for CRUD operations
│
├── frontend/                   # React + Vite application
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx            # React entry point
│       ├── App.jsx             # Main app component
│       ├── App.css             # Component styles
│       └── index.css           # Global styles
│
└── db/
    └── init.sql                # Database initialization script
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** (v20.0+)
- **Docker Compose** (v1.29+)
- **Node.js** (v16+) - Optional, for local development
- **npm or yarn** (v8+) - Optional, for local development

---

## 🚀 Setup & Installation

### Option 1: Using Docker Compose (Recommended)

1. **Clone or download the project**
   ```bash
   cd person-app
   ```

2. **Start all services with Docker Compose**
   ```bash
   docker compose up --build
   ```

   This will:
   - Build the Docker images for frontend and backend
   - Start the PostgreSQL database
   - Initialize the database with `init.sql`
   - Start the backend API on port 5001
   - Start the frontend on port 5173

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5001
   - Database: localhost:5432

### Option 2: Local Development (Without Docker)

#### Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file
echo "DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=persondb
PORT=5000" > .env

# Start the server
npm run dev
```

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

#### Database Setup
- Install PostgreSQL locally
- Create database `persondb`
- Run the SQL commands from `db/init.sql`

---

## 📊 Running the Application

### Start the Application
```bash
docker compose up --build
```

### Stop the Application
```bash
docker compose down
```

### View Logs
```bash
docker compose logs -f
```

### Rebuild Containers
```bash
docker compose up --build --no-cache
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5001/api/people
```

### Endpoints

#### 1. **Get All Contacts**
```http
GET /api/people
```

**Response (200):**
```json
[
  {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com"
  },
  {
    "id": 2,
    "full_name": "Jane Smith",
    "email": "jane@example.com"
  }
]
```

---

#### 2. **Get Single Contact**
```http
GET /api/people/:id
```

**Parameters:**
- `id` (number, required) - Contact ID

**Response (200):**
```json
{
  "id": 1,
  "full_name": "John Doe",
  "email": "john@example.com"
}
```

---

#### 3. **Create Contact** ➕
```http
POST /api/people
Content-Type: application/json

{
  "full_name": "John Doe",
  "email": "john@example.com"
}
```

**Response (201):**
```json
{
  "id": 1,
  "full_name": "John Doe",
  "email": "john@example.com"
}
```

**Error (400):**
```json
{
  "error": "VALIDATION_ERROR"
}
```

**Error (409):**
```json
{
  "error": "EMAIL_ALREADY_EXISTS"
}
```

---

#### 4. **Update Contact** ✏️
```http
PUT /api/people/:id
Content-Type: application/json

{
  "full_name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Parameters:**
- `id` (number, required) - Contact ID

**Response (200):**
```json
{
  "id": 1,
  "full_name": "Jane Doe",
  "email": "jane@example.com"
}
```

---

#### 5. **Delete Contact** 🗑️
```http
DELETE /api/people/:id
```

**Parameters:**
- `id` (number, required) - Contact ID

**Response (200):**
```json
{
  "message": "Deleted"
}
```

---

## 📸 Usage & Screenshots

### Form Page
The main interface displays:
- **Header** with project title and subtitle
- **Input Form** for adding/editing contacts with:
  - Full Name input field
  - Email input field
  - Submit button (changes between "Add Person" and "Update Person")
  - Status messages (success/error notifications)

### Contacts List Page
Below the form, displays:
- **List Title** showing total number of contacts
- **Contact Cards** for each person with:
  - Contact name (bold, prominent)
  - Email address
  - Edit button (✏️) - loads contact into form
  - Delete button (🗑️) - removes contact with confirmation
- **Empty State** message when no contacts exist

### CRUD Operations

**Creating a Contact:**
1. Enter full name and email in the form
2. Click "➕ Add Person"
3. See success message (✅ Added successfully)
4. Contact appears in the list below

**Reading Contacts:**
1. All contacts display automatically in the list
2. Contact count shown in the list header
3. Each contact shows name and email

**Updating a Contact:**
1. Click "✏️ Edit" button on any contact
2. Form populates with existing data
3. Modify the information
4. Button changes to "💾 Update Person"
5. See success message (✅ Updated successfully)

**Deleting a Contact:**
1. Click "🗑️ Delete" button on any contact
2. Confirmation dialog appears
3. Confirm deletion
4. Contact removed and success message (🗑 Deleted) shown

### UI Features
- 🎨 **Modern Design** - Gradient buttons, smooth animations
- 📱 **Responsive** - Works on desktop, tablet, and mobile
- ⚡ **Smooth Interactions** - Button hover effects, input focus states
- ✔️ **Validation** - Email format validation with error messages
- 📋 **Color Scheme** - Purple/blue gradients with professional styling

---

## 🔧 Environment Variables

### Backend (.env)
```
DB_HOST=db
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=persondb
PORT=5000
```

### Docker Compose (docker-compose.yml)
All environment variables are pre-configured in the docker-compose.yml file.

---

## 📝 Database Schema

```sql
CREATE TABLE IF NOT EXISTS people (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL
);
```

---

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements.

---

## 📄 License

This project is open source and available under the MIT License.

---

## ❓ Troubleshooting

### Port Already in Use
```bash
# Change port in docker-compose.yml or kill process on port
lsof -i :5173  # Find process on port 5173
kill -9 <PID>  # Kill the process
```

### Database Connection Error
```bash
# Restart the database service
docker compose restart db
```

### Frontend Not Loading
- Clear browser cache
- Check if frontend is running: http://localhost:5173
- Check logs: `docker compose logs frontend`

### API Not Responding
- Verify backend is running: http://localhost:5001
- Check logs: `docker compose logs backend`
- Ensure database is initialized

---

## 📞 Support

For issues or questions, please check the logs:
```bash
docker compose logs -f
```

---

**Happy managing! 🎉**