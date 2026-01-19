# Daily Expense Tracker

A full-stack web application for tracking daily expenses with comprehensive dashboard analytics, built with React, Node.js, Express, and SQLite.

## 🏗️ Architecture Overview

### High-Level Architecture

```
┌─────────────────┐
│   React Frontend│  (Port 3000)
│   - Components  │
│   - Context API │
│   - Tailwind CSS│
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────┐
│  Express Backend│  (Port 5000)
│   - REST API    │
│   - Controllers │
│   - Routes      │
└────────┬────────┘
         │
┌────────▼────────┐
│  Prisma ORM     │
└────────┬────────┘
         │
┌────────▼────────┐
│   SQLite DB     │
│  (expenses.db)  │
└─────────────────┘
```

### Technology Stack Decisions

**Frontend:**

- **React 18** - Latest stable version with functional components
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Context API** - Chosen over Redux Toolkit because:
  - Simpler state management for this use case
  - No need for complex middleware or async handling
  - Built-in React solution, no additional dependencies
  - Sufficient for managing expense data and UI state

**Backend:**

- **Node.js + Express** - Chosen over Next.js API routes because:
  - Separation of concerns (frontend and backend are independent)
  - Easier to scale and deploy separately
  - More flexible for future microservices architecture
  - Standard REST API pattern

**Database:**

- **SQLite with Prisma ORM** - Chosen over PostgreSQL because:
  - Zero configuration, perfect for development
  - File-based database, easy to backup and share
  - Prisma provides type-safe database access
  - Can easily migrate to PostgreSQL in production

**Testing:**

- **Jest** - JavaScript testing framework
- **React Testing Library** - Component testing utilities
- **Supertest** - HTTP assertion library for API testing

## 📁 Project Structure

```
expense-tracker/
├── backend/
│   ├── __tests__/
│   │   └── expenseController.test.js
│   ├── controllers/
│   │   └── expenseController.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── expenses.db (generated)
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── __tests__/
│   │   │   ├── Dashboard.test.jsx
│   │   │   └── ExpenseForm.test.jsx
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   └── ExpenseList.jsx
│   │   ├── context/
│   │   │   └── ExpenseContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── setupTests.js
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── jest.config.js
│   └── babel.config.js
├── .gitignore
└── README.md
```

## 🗄️ Database Schema

```prisma
model Expense {
  id          Int      @id @default(autoincrement())
  date        DateTime @default(now())
  amount      Float
  category    String
  description String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([date])
  @@index([category])
}
```

### Categories

The application supports the following expense categories:

- Grocery
- Petrol
- Medicine
- Vegetables
- Fruits
- Restaurant
- Transport
- Utilities
- Entertainment
- Other

## 🔌 API Endpoints

### Base URL

```
http://localhost:5000/api
```

### Expense Endpoints

#### Get All Expenses

```http
GET /api/expenses
```

**Response:**

```json
[
  {
    "id": 1,
    "date": "2024-01-15T00:00:00.000Z",
    "amount": 100.5,
    "category": "grocery",
    "description": "Weekly groceries",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
]
```

#### Get Expense by ID

```http
GET /api/expenses/:id
```

#### Create Expense

```http
POST /api/expenses
Content-Type: application/json

{
  "date": "2024-01-15",
  "amount": 100.50,
  "category": "grocery",
  "description": "Optional description"
}
```

#### Update Expense

```http
PUT /api/expenses/:id
Content-Type: application/json

{
  "amount": 150.75,
  "category": "petrol"
}
```

#### Delete Expense

```http
DELETE /api/expenses/:id
```

#### Get Daily Summary

```http
GET /api/expenses/summary/daily/:date
```

**Example:** `GET /api/expenses/summary/daily/2024-01-15`

**Response:**

```json
{
  "date": "2024-01-15",
  "total": 250.50,
  "count": 3,
  "expenses": [...],
  "categoryBreakdown": {
    "grocery": 100.50,
    "petrol": 150.00
  }
}
```

#### Get Monthly Summary

```http
GET /api/expenses/summary/monthly/:year/:month
```

**Example:** `GET /api/expenses/summary/monthly/2024/1`

**Response:**

```json
{
  "year": 2024,
  "month": 1,
  "total": 5000.00,
  "count": 50,
  "categoryBreakdown": {...},
  "dailyBreakdown": {
    "2024-01-01": 200.00,
    "2024-01-02": 150.00
  }
}
```

#### Get Category Summary

```http
GET /api/expenses/summary/categories/:year/:month
```

#### Get Expenses by Date Range

```http
GET /api/expenses/range/start/:startDate/end/:endDate
```

#### Get Expenses by Category

```http
GET /api/expenses/category/:category
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd expense-tracker
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Generate Prisma Client
npm run prisma:generate

# Run database migrations (creates expenses.db file)
npm run prisma:migrate

# Start the backend server (development mode)
npm run dev

# Or start in production mode
npm start
```

The backend server will start on `http://localhost:5000`

**Important:** The database file (`backend/prisma/expenses.db`) persists all your data locally. Even if you close and restart the application, all your expenses will be saved and available.

### Step 3: Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:3000`

### Step 4: Verify Installation

1. Backend health check: Visit `http://localhost:5000/api/health`
2. Frontend: Visit `http://localhost:3000`

## 🧪 Running Tests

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

### Test Coverage

```bash
# Backend
cd backend
npm test -- --coverage

# Frontend
cd frontend
npm run test:coverage
```

## 📦 Building for Production

### Backend

The backend doesn't require a build step. Simply run:

```bash
cd backend
npm start
```

### Frontend

```bash
cd frontend
npm run build
```

The production build will be in the `frontend/dist` directory.

To preview the production build:

```bash
cd frontend
npm run preview
```

## 🎨 Features

### 1. Expense Input Form

- Date picker
- Amount input with validation
- Category dropdown (10 predefined categories)
- Optional description field
- Real-time form validation
- Success/error notifications

### 2. Dashboard

- **Today's Expenses**: Real-time total for current day
- **Daily Summary**: View expenses for any specific date with category breakdown
- **Monthly Summary**: View expenses for any month with:
  - Total amount
  - Category-wise breakdown
  - Daily breakdown

### 3. Expense List

- View all expenses in a table format
- Filter by category
- Sort by date or amount
- Delete expenses with confirmation
- Responsive design for mobile devices

### 4. Calculations

- Automatic calculation of daily totals
- Monthly totals with category breakdown
- Real-time updates when expenses are added/deleted

## 🎯 Usage Guide

### Adding an Expense

1. Fill in the expense form on the left side
2. Select date, enter amount, choose category
3. Optionally add a description
4. Click "Add Expense"
5. The expense will appear in the list and update all summaries

### Viewing Summaries

- **Today's Total**: Automatically displayed at the top
- **Daily Summary**: Select a date to view expenses for that day
- **Monthly Summary**: Select month and year to view monthly breakdown

### Managing Expenses

- Use the filter dropdown to view expenses by category
- Sort expenses by date (newest first) or amount (highest first)
- Click the delete icon (🗑️) to remove an expense

## 🔧 Configuration

### Environment Variables

**Backend (.env):**

```env
PORT=5000
DATABASE_URL="file:./prisma/expenses.db"
NODE_ENV=development
```

**Frontend:**
Create `frontend/.env` if you need to change the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

### Data Persistence

**All expense data is automatically saved to the SQLite database:**
- **Database Location:** `backend/prisma/expenses.db`
- **Persistence:** Data is saved automatically on every create, update, or delete operation
- **Survival:** All data persists even after closing and restarting the application
- **Backup:** Use `npm run backup:db` in the backend directory to create timestamped backups

**Important Notes:**
- The database file (`expenses.db`) is stored locally on your machine
- The file is excluded from git (via `.gitignore`) but persists on your local filesystem
- If you delete the `expenses.db` file, all data will be lost (unless you have a backup)
- To backup your data: `cd backend && npm run backup:db`

## 🐛 Troubleshooting

### Backend Issues

**Database not found:**

```bash
cd backend
npm run prisma:migrate
npm run prisma:generate
```

**Port already in use:**
Change the PORT in `backend/.env` file

### Frontend Issues

**API connection errors:**

- Ensure backend is running on port 5000
- Check CORS settings in backend/server.js
- Verify API_URL in frontend/src/services/api.js

**Styles not loading:**

```bash
cd frontend
npm install
```

## 📝 Development Notes

### Code Style

- Functional components only (no class components)
- ES6+ JavaScript features
- Consistent naming conventions (camelCase for variables, PascalCase for components)
- Comments for complex logic

### State Management

- React Context API for global state
- Local state for component-specific data
- API calls abstracted in service layer

### Error Handling

- Try-catch blocks in async functions
- User-friendly error messages
- Loading states for async operations

## 🔐 Security Considerations

For production deployment, consider:

- Input sanitization and validation
- Rate limiting on API endpoints
- Authentication and authorization
- HTTPS encryption
- SQL injection prevention (Prisma handles this)
- CORS configuration for specific origins

## 📈 Future Enhancements

- User authentication and multi-user support
- Export expenses to CSV/PDF
- Budget setting and alerts
- Recurring expenses
- Charts and graphs for visualization
- Mobile app version
- Dark mode theme

## 📄 License

ISC

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📞 Support

For issues and questions, please open an issue on the repository.

---

**Built with ❤️ using React, Node.js, Express, and Prisma**
