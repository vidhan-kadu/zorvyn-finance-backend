# 🏦 Zorvyn Finance Backend Portal

A robust, role-based Finance Data Processing and Access Control API built with Node.js, Express, and MongoDB. This backend allows different users (Admins, Analysts, Viewers) to manage financial records securely via JWT authentication and outputs dynamic dashboard analytics calculated directly via MongoDB Aggregation Pipelines.

## 🚀 Built With
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ORM)
- **Security:** JSON Web Tokens (JWT) & bcryptjs for password hashing
- **Architecture:** Model-View-Controller (MVC)

---

## 🛠️ Step-by-Step Setup

### 1. Prerequisites
Make sure you have Node.js installed.
```bash
node -v
npm -v
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory (this is already ignored by `.gitignore` for security) and add:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/finance_dashboard
JWT_SECRET=your_super_secret_key_here
```

### 4. Start the Server
```bash
npm run dev
```
You should see:
> `Server running on port 5000`
> `MongoDB Connected`

---

## 🔐 Role-Based Access Control (RBAC)

The system handles strict authorization to protect financial data:
- **Admin**: Full Access. Can create/update/delete any transaction and manage users (soft delete).
- **Analyst**: Has Read-Only access to Transactions and the Dashboard Analytics. Cannot modify any records.
- **Viewer**: Has restricted access. Can only view the high-level Dashboard Summary.

*(Note: If a user's account is deleted by an Admin, a "Soft Delete" activates (`isActive: false`), and that user's login is permanently blocked to preserve historical financial records).*

---

## 🧪 API Endpoints & Testing Guide

Use Postman or Curl to test. Make sure to first login to receive a `Bearer Token`, then pass it in the Headers: `Authorization: Bearer <TOKEN>`

### 1. Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/api/auth/register` | Register a new account | Public |
| `POST` | `/api/auth/login` | Login and receive a JWT | Public |
| `GET` | `/api/auth/me` | Fetch your active profile | Private |

### 2. Financial Transactions
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/transactions` | Fetch all records (supports `?type=`, `?page=`) | Admin, Analyst |
| `POST` | `/api/transactions` | Create a new income/expense | Admin |
| `PUT` | `/api/transactions/:id` | Edit an existing record | Admin |
| `DELETE`| `/api/transactions/:id` | Remove a record permanently | Admin |

### 3. Dashboard Analytics
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/dashboard/summary`| Returns aggregated Income, Exp, Balance | Admin, Analyst, Viewer |

### 4. User Management
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/users` | List all system users | Admin |
| `DELETE`| `/api/users/:id` | "Soft Delete" deactivate a user account | Admin |

---

## 📊 Analytics Implementation
The `/api/dashboard/summary` endpoint utilizes **MongoDB Aggregation `$group`** pipelines to do advanced math (calculating Total Income & Expenses dynamically separated by category) natively at the database level. This guarantees extreme performance scalability instead of downloading thousands of JSON records to calculate them inside the Node.js event loop.