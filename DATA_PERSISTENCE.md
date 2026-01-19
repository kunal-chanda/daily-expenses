# Data Persistence Guide

## ✅ Your Data is Already Being Saved!

The Expense Tracker application uses **SQLite database** which automatically persists all your data to a local file.

## 📍 Database Location

**File Path:** `backend/prisma/expenses.db`

This file stores all your expenses permanently on your local machine.

## 🔄 How It Works

1. **Automatic Saving:** Every time you:
   - Add an expense
   - Update an expense
   - Delete an expense
   
   The changes are immediately saved to the database file.

2. **Persistence:** The database file remains on your computer even when you:
   - Close the application
   - Restart your computer
   - Stop the servers

3. **Data Recovery:** When you restart the application, all your previous expenses are automatically loaded from the database.

## 🧪 Test Data Persistence

1. **Add some expenses** using the form
2. **Close the application** (stop both frontend and backend servers)
3. **Restart the application:**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```
4. **Verify:** All your expenses should still be there!

## 💾 Backup Your Data

### Manual Backup
Simply copy the database file:
```bash
# Windows
copy backend\prisma\expenses.db backend\prisma\expenses-backup.db

# Mac/Linux
cp backend/prisma/expenses.db backend/prisma/expenses-backup.db
```

### Automated Backup Script
```bash
cd backend
npm run backup:db
```

This creates a timestamped backup in `backend/prisma/backups/` directory.

## ⚠️ Important Notes

1. **Don't Delete:** Never delete the `expenses.db` file unless you want to lose all data
2. **Backup Regularly:** Make backups before major changes or updates
3. **File Location:** The database file is in `backend/prisma/` directory
4. **Git Exclusion:** The database file is excluded from git (via `.gitignore`) but persists locally

## 🔍 Verify Database Status

Check if your database file exists:
```bash
# Windows PowerShell
Test-Path backend\prisma\expenses.db

# Mac/Linux
ls backend/prisma/expenses.db
```

View database contents using Prisma Studio:
```bash
cd backend
npm run prisma:studio
```

This opens a web interface at `http://localhost:5555` where you can view and edit your expenses directly.

## 📊 Database Schema

The database stores expenses with the following fields:
- `id` - Unique identifier
- `date` - Expense date
- `amount` - Expense amount
- `category` - Expense category
- `description` - Optional description
- `createdAt` - When the expense was created
- `updatedAt` - When the expense was last updated

## 🚨 Troubleshooting

### Data Not Persisting?

1. **Check file permissions:** Ensure the application can write to `backend/prisma/` directory
2. **Check disk space:** Ensure you have enough disk space
3. **Check database file:** Verify `expenses.db` exists in `backend/prisma/`
4. **Restart servers:** Sometimes a server restart helps

### Lost Data?

1. **Check backups:** Look in `backend/prisma/backups/` directory
2. **Check database file:** Verify `expenses.db` still exists
3. **Restore from backup:** Copy a backup file back to `expenses.db`

### Database Corrupted?

1. **Stop the application**
2. **Restore from backup** (if available)
3. **Or reset database:**
   ```bash
   cd backend
   rm prisma/expenses.db
   npm run prisma:migrate
   ```
   ⚠️ **Warning:** This will delete all data!

---

**Your data is safe and persists automatically!** 🎉

