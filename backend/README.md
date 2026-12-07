# Orvix Studios - Backend (Next.js API & MongoDB)

This is the backend service for **Orvix Studios**, built using Next.js Headless API routes and MongoDB with Mongoose.

## 🚀 Features

- **Next.js App Router API Routes**: Modern, high-performance API endpoints.
- **MongoDB & Mongoose**: Database connection pooling and object modeling.
- **CORS Configured**: Pre-configured to communicate seamlessly with `frontend` on port `3000`.
- **Pre-built Endpoints**:
  - `GET /` - Backend API metadata & available endpoints
  - `GET /api/health` - Health check & MongoDB connection status
  - `GET /api/users` - Fetch user list
  - `POST /api/users` - Create user
  - `POST /api/auth/register` - User registration
  - `POST /api/auth/login` - User login

## 📁 Directory Structure

```text
backend/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts
│   │   │   │   └── register/route.ts
│   │   │   ├── health/route.ts
│   │   │   └── users/route.ts
│   │   └── route.ts
│   ├── lib/
│   │   ├── mongodb.ts        # Cached MongoDB/Mongoose connection
│   │   └── response.ts       # Standardized API response helpers
│   ├── models/
│   │   ├── User.ts           # Mongoose User schema & model
│   │   └── index.ts
│   └── types/
│       └── index.ts          # TypeScript interfaces
├── .env.example
├── .env.local
├── next.config.ts
├── package.json
└── tsconfig.json
```

## ⚙️ Getting Started

1. **Install Dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables**:
   Update `.env.local` with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/orvix_studios
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The backend server will run on `http://localhost:5000`.
