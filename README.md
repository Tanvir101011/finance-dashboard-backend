# 📊 Finance Dashboard Backend

## 🚀 Overview
This is a robust backend system developed for a **Finance Dashboard**. It focuses on secure data management, Role-Based Access Control (RBAC), and real-time financial data aggregation.

Built with **Node.js**, **Express.js**, and **MongoDB Atlas**, it follows a layered architecture to ensure scalability and clean code.

---

## ✨ Key Features

### 🔐 Role-Based Access Control (RBAC)
Custom middleware enforces permissions based on user roles:

- **Admin**
  - Full CRUD access (Create, Read, Update, Delete)
- **Analyst / Viewer**
  - Read-only access for transactions and summaries

---

### 📈 Financial Data Aggregation
- Dedicated summary API
- Calculates:
  - Total Income
  - Total Expenses
  - Net Balance
- Uses JavaScript `reduce()` method for dynamic computation

---

### ☁️ Data Persistence
- Fully integrated with **MongoDB Atlas**
- Ensures reliable cloud storage and data integrity

---

### 🔍 Smart Filtering
Supports filtering via query parameters:

```bash
/api/transactions?type=Income
/api/transactions?category=Food
```

---

## 🛠️ Tech Stack

- **Runtime:** Node.js  
- **Framework:** Express.js  
- **Database:** MongoDB (Mongoose ODM)  
- **Environment:** Dotenv  
- **Development:** Nodemon  

---

## ⚙️ Setup & Installation

### 1. Extract the Files
Unzip the project folder to your desired directory.

---

### 2. Install Dependencies
```bash
npm install
```

---

### 3. Environment Configuration

Create a `.env` file in the root directory and add:

```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
```

---

### 4. Start the Server

#### ▶️ Production Mode
```bash
npm start
```

#### 🔄 Development Mode
```bash
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint                     | Access    | Description |
|--------|-----------------------------|-----------|-------------|
| GET    | /api/transactions           | All Roles | Fetch all records (with filtering) |
| GET    | /api/transactions/summary   | All Roles | Get total income, expenses & balance |
| POST   | /api/transactions           | Admin     | Create a new record |
| PUT    | /api/transactions/:id       | Admin     | Update a record |
| DELETE | /api/transactions/:id       | Admin     | Delete a record |

---

## 🧪 Testing (RBAC)

Use header-based mock authentication in Postman:

### Steps:
1. Go to **Headers**
2. Add:
   ```
   x-user-role
   ```
3. Set value:
   - Admin
   - Analyst
   - Viewer

> ⚠️ Default role is **Viewer** if header is missing.

---

## 🧠 Assumptions & Design Decisions

### 📌 Scalability
- Layered architecture:
  ```
  Routes → Controllers → Models
  ```

---

### 🔐 Security
- RBAC implemented via custom middleware

---

### ⚡ Performance
- Optimized aggregation using `reduce()`
- Efficient even with large datasets

---

## 📁 Project Structure

```bash
project-root/
│
├── routes/
├── controllers/
├── models/
├── middleware/
├── config/
├── .env
├── package.json
└── server.js
```

---

## 📌 Future Improvements

- JWT Authentication
- User Management System
- Pagination & Sorting
- Data Visualization Integration
- Deployment (Render / AWS / Docker)

---

