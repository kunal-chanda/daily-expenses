# Architecture Documentation

## System Architecture

### Overview
The Daily Expense Tracker is a full-stack application following a client-server architecture pattern with clear separation between frontend and backend.

```
┌─────────────────────────────────────────────────────────┐
│                    Client Layer                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │         React Frontend (Port 3000)              │  │
│  │  • Components (UI)                              │  │
│  │  • Context API (State Management)                │  │
│  │  • Services (API Communication)                  │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                        │
                        │ HTTP/REST API
                        │
┌─────────────────────────────────────────────────────────┐
│                    Server Layer                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │      Express Backend (Port 5000)                │  │
│  │  • Routes (API Endpoints)                        │  │
│  │  • Controllers (Business Logic)                  │  │
│  │  • Middleware (CORS, Error Handling)             │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                        │
                        │ Prisma ORM
                        │
┌─────────────────────────────────────────────────────────┐
│                    Data Layer                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │         SQLite Database                          │  │
│  │  • expenses.db (File-based)                      │  │
│  │  • Indexed for Performance                      │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Technology Decisions

### Frontend: React with Context API

**Why React Context API over Redux Toolkit?**
1. **Simplicity**: For this application, the state management needs are straightforward - managing expense data and UI state. Context API provides sufficient functionality without the overhead of Redux.
2. **No Middleware Needed**: We don't require complex async handling, middleware, or time-travel debugging that Redux provides.
3. **Built-in Solution**: Context API is part of React, reducing dependencies and bundle size.
4. **Easier Learning Curve**: Simpler for developers to understand and maintain.

**When to Consider Redux:**
- Multiple complex state slices
- Need for middleware (logging, async actions)
- Time-travel debugging requirements
- Large team with complex state interactions

### Backend: Node.js + Express

**Why Express over Next.js API Routes?**
1. **Separation of Concerns**: Frontend and backend are independent services, allowing:
   - Independent deployment and scaling
   - Different teams can work on each service
   - Easier to migrate to microservices architecture
2. **Flexibility**: Express provides more control over server configuration, middleware, and routing.
3. **Standard REST API**: Clear API contract that can be consumed by any client (web, mobile, desktop).
4. **Easier Testing**: Standalone API is easier to test in isolation.

**When to Consider Next.js:**
- Server-side rendering requirements
- API routes tightly coupled with pages
- Need for built-in optimizations (image optimization, etc.)

### Database: SQLite with Prisma

**Why SQLite over PostgreSQL?**
1. **Zero Configuration**: No need to set up a database server, perfect for development.
2. **File-based**: Easy to backup, share, and version control (though we exclude it from git).
3. **Sufficient for MVP**: Handles the expected load for a personal expense tracker.
4. **Easy Migration**: Prisma makes it easy to migrate to PostgreSQL later if needed.

**Why Prisma ORM?**
1. **Type Safety**: Generates TypeScript types from schema.
2. **Migration Management**: Built-in migration system.
3. **Developer Experience**: Excellent tooling (Prisma Studio).
4. **Performance**: Efficient query building and connection pooling.

**When to Consider PostgreSQL:**
- Production deployment with multiple users
- Need for advanced features (full-text search, JSON queries)
- Concurrent write requirements
- Larger dataset requirements

## Component Architecture

### Frontend Structure

```
src/
├── components/          # Presentational Components
│   ├── ExpenseForm.jsx   # Form for adding expenses
│   ├── Dashboard.jsx     # Summary cards and charts
│   └── ExpenseList.jsx   # Table view of expenses
├── context/              # State Management
│   └── ExpenseContext.jsx # Global state and actions
├── services/             # API Communication
│   └── api.js            # Axios-based API client
└── App.jsx               # Root component
```

### Component Responsibilities

**ExpenseForm**
- Handles user input
- Client-side validation
- Calls `addExpense` from context
- Displays success/error messages

**Dashboard**
- Fetches and displays summaries
- Date/month selection
- Category breakdown visualization
- Real-time calculations

**ExpenseList**
- Displays expenses in table format
- Filtering and sorting
- Delete functionality
- Responsive design

**ExpenseContext**
- Centralized state management
- API calls abstraction
- Loading and error states
- State updates

### Backend Structure

```
backend/
├── routes/               # API Route Definitions
│   └── expenseRoutes.js  # Endpoint mappings
├── controllers/          # Business Logic
│   └── expenseController.js # CRUD operations
├── prisma/               # Database Schema
│   └── schema.prisma     # Data model
└── server.js             # Express app setup
```

### Controller Pattern

Each controller method:
1. Validates input
2. Interacts with database via Prisma
3. Handles errors
4. Returns appropriate HTTP responses

## Data Flow

### Adding an Expense

```
User Input (ExpenseForm)
    ↓
Form Validation (Client-side)
    ↓
addExpense() in Context
    ↓
API Service (POST /api/expenses)
    ↓
Express Route Handler
    ↓
Controller (createExpense)
    ↓
Prisma Client (Database Write)
    ↓
SQLite Database
    ↓
Response back through chain
    ↓
Context State Update
    ↓
UI Re-render (All components)
```

### Fetching Summaries

```
Dashboard Component Mount
    ↓
useEffect Hook
    ↓
loadDailySummary() / loadMonthlySummary()
    ↓
API Service (GET /api/expenses/summary/...)
    ↓
Express Route Handler
    ↓
Controller (getDailySummary / getMonthlySummary)
    ↓
Prisma Query (with aggregations)
    ↓
SQLite Database
    ↓
Calculated Response
    ↓
Context State Update
    ↓
Dashboard Re-render
```

## API Design

### RESTful Principles

- **GET** for retrieving data
- **POST** for creating resources
- **PUT** for updating resources
- **DELETE** for removing resources

### Endpoint Structure

```
/api/expenses              # Collection operations
/api/expenses/:id          # Resource operations
/api/expenses/summary/...  # Aggregated data
```

### Response Format

**Success:**
```json
{
  "id": 1,
  "date": "2024-01-15T00:00:00.000Z",
  "amount": 100.50,
  "category": "grocery",
  "description": "Weekly groceries"
}
```

**Error:**
```json
{
  "error": "Error message"
}
```

## State Management Strategy

### Global State (Context API)
- Expenses list
- Daily/Monthly summaries
- Loading states
- Error messages

### Local State (useState)
- Form inputs
- Filter selections
- UI-specific state (modals, dropdowns)

### Derived State
- Today's total (calculated from expenses)
- Filtered expenses (computed from filter + expenses)

## Security Considerations

### Current Implementation
- Input validation (client + server)
- SQL injection prevention (Prisma)
- CORS configuration
- Error message sanitization

### Production Recommendations
- Authentication & Authorization
- Rate limiting
- Input sanitization library
- HTTPS enforcement
- Environment variable security
- Database encryption

## Performance Optimizations

### Implemented
- Database indexes on `date` and `category`
- Efficient Prisma queries
- React memoization where needed
- Lazy loading for large lists

### Future Optimizations
- Pagination for expense list
- Caching for summaries
- Debouncing for filters
- Virtual scrolling for large datasets

## Testing Strategy

### Unit Tests
- Component rendering
- Form validation
- API endpoint responses
- Business logic

### Integration Tests
- API + Database interactions
- Component + Context interactions

### Test Coverage Goals
- Components: 80%+
- Controllers: 90%+
- Critical paths: 100%

## Deployment Architecture

### Development
```
Local Machine
├── Frontend (Vite Dev Server)
└── Backend (Node.js + Express)
    └── SQLite (Local file)
```

### Production (Recommended)
```
┌─────────────────┐
│   CDN/Static     │  Frontend Build
│   Hosting        │  (Vercel, Netlify)
└─────────────────┘
        │
        │ HTTPS
        │
┌─────────────────┐
│   Cloud Server  │  Backend API
│   (Node.js)     │  (AWS, Heroku, Railway)
└─────────────────┘
        │
        │
┌─────────────────┐
│   Database      │  PostgreSQL
│   (Managed)     │  (AWS RDS, Supabase)
└─────────────────┘
```

## Scalability Considerations

### Current Limitations
- Single-user application
- File-based database
- No caching layer
- Synchronous operations

### Scaling Path
1. **Add Authentication**: Multi-user support
2. **Migrate to PostgreSQL**: Better concurrency
3. **Add Caching**: Redis for summaries
4. **Implement Pagination**: Handle large datasets
5. **Add Background Jobs**: For heavy calculations
6. **Microservices**: Split into smaller services if needed

## Monitoring & Observability

### Recommended Additions
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Logging (Winston, Pino)
- Analytics (User behavior tracking)

---

This architecture provides a solid foundation for a production-ready expense tracking application while maintaining simplicity and developer experience.

