const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');

// Get all expenses
router.get('/', expenseController.getAllExpenses);

// Get expense by ID
router.get('/:id', expenseController.getExpenseById);

// Create new expense
router.post('/', expenseController.createExpense);

// Update expense
router.put('/:id', expenseController.updateExpense);

// Delete expense
router.delete('/:id', expenseController.deleteExpense);

// Get expenses by date range
router.get('/range/start/:startDate/end/:endDate', expenseController.getExpensesByDateRange);

// Get expenses by category
router.get('/category/:category', expenseController.getExpensesByCategory);

// Get daily summary
router.get('/summary/daily/:date', expenseController.getDailySummary);

// Get monthly summary
router.get('/summary/monthly/:year/:month', expenseController.getMonthlySummary);

// Get category summary
router.get('/summary/categories/:year/:month', expenseController.getCategorySummary);

module.exports = router;

