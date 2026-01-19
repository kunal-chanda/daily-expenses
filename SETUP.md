# Quick Setup Guide

## Prerequisites
- Node.js v18+ installed
- npm or yarn package manager

## One-Command Setup (Recommended)

From the root directory:
```bash
npm run setup
```

This will:
1. Install all dependencies (backend + frontend)
2. Generate Prisma Client
3. Run database migrations

## Manual Setup

### Backend Setup
```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
```

### Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend runs on: http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:3000

## Running Tests

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Database Management

### View Database (Prisma Studio)
```bash
cd backend
npm run prisma:studio
```

### Reset Database
```bash
cd backend
rm prisma/expenses.db
npm run prisma:migrate
```

## Troubleshooting

**Port already in use:**
- Backend: Change PORT in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

**Database errors:**
```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
```

**Module not found errors:**
```bash
# Reinstall dependencies
npm run install:all
```

