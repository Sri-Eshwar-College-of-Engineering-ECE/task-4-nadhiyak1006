# Secure Fintech Payment Gateway Service 🚀💳

Complete full-stack web app with React frontend and Node/Express/MongoDB backend.

## ✨ Features
- ✅ User Auth (Register/Login with JWT, bcrypt, mock OTP)
- ✅ Wallet System (add money, send P2P, balance)
- ✅ Simulated Payments (95% success rate)
- ✅ Transaction History & Admin Panel
- ✅ Security (rate-limit, helmet, validation, input sanitization)
- ✅ Modern UI (Tailwind, dark mode, responsive)
- ✅ Protected routes, error handling

## 🛠 Tech Stack
**Backend:** Node.js, Express, MongoDB, JWT, bcryptjs, Joi, rate-limit, helmet
**Frontend:** React (Vite), TailwindCSS, React Router, React Hook Form, Axios, Heroicons
**Database:** MongoDB (local)

## 📦 Setup Instructions

### 1. Prerequisites
```
- Node.js 18+
- MongoDB (local: install MongoDB Community, run `mongod`)
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env: MONGODB_URI=mongodb://localhost:27017/fintechdb
# JWT_SECRET=your-64-char-secret-key-here
npm run dev
```
Backend runs on `http://localhost:5000`

**Test:** `curl http://localhost:5000/api/health`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:3000` (proxies /api to backend)

### 4. Create Test Users
Register via UI or Postman:
```
POST http://localhost:5000/api/auth/register
{
  "name": "Test User",
  "email": "test@example.com", 
  "phone": "9876543210",
  "password": "password123"
}
```
Check console for mock OTP (demo skips verify).

**Admin user:** Manually set `isAdmin: true` in MongoDB Compass or create via register then update.

### 5. API Endpoints (Postman Collection)
```
Auth:
POST /api/auth/register
POST /api/auth/login

Wallet:
GET /api/wallet
POST /api/wallet/add-money { "amount": 100 }
POST /api/wallet/send-money { "phone": "9876543210", "amount": 50 }

Transactions:
GET /api/transactions/history?page=1&limit=10

Admin (Authorization: Bearer <token>):
GET /api/admin/users
GET /api/admin/transactions
```

### Sample Postman Requests
1. Register → Get OTP from console
2. Login → Get JWT token
3. Add money → Simulates payment
4. Send money → P2P transfer

## 🚀 Run Commands
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev

# MongoDB
mongod
```

Open `http://localhost:3000` → Register/Login → Add money → Send → Dashboard/Wallet/Transactions

## 🛡️ Security Features Implemented
- JWT auth & protected routes
- bcrypt password hashing
- Rate limiting on auth
- Helmet security headers
- Joi validation & sanitization
- CORS restricted
- MongoDB safe queries
- Input limits (10kb JSON)

## 📱 Screenshots
*(Add screenshots after running)*

## 🔮 Next Steps / Production
- Real SMS OTP (Twilio)
- Email notifications (Nodemailer)
- Payment gateway (Stripe/Razorpay)
- Redis for sessions
- Docker deployment
- HTTPS/SSL
- CI/CD

**Full working demo ready!** 🎉

---
Built by BLACKBOXAI - Senior Full-Stack Developer

