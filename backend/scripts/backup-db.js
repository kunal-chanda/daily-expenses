/**
 * Database Backup Script
 * Creates a backup of the expenses database
 * Usage: node scripts/backup-db.js
 */

const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../prisma/expenses.db');
const backupDir = path.join(__dirname, '../prisma/backups');

// Create backups directory if it doesn't exist
if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

// Generate backup filename with timestamp
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupPath = path.join(backupDir, `expenses-backup-${timestamp}.db`);

try {
  if (fs.existsSync(dbPath)) {
    fs.copyFileSync(dbPath, backupPath);
    console.log(`✅ Database backed up to: ${backupPath}`);
  } else {
    console.log('⚠️  Database file not found. Nothing to backup.');
  }
} catch (error) {
  console.error('❌ Error backing up database:', error.message);
  process.exit(1);
}

