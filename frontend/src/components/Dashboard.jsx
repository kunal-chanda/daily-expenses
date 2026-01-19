import React, { useState, useEffect, useRef } from 'react';
import { useExpense } from '../context/ExpenseContext';

const Dashboard = () => {
  const { expenses, loadDailySummary, loadMonthlySummary, loadCategorySummary } = useExpense();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [dailySummary, setDailySummary] = useState(null);
  const [monthlySummary, setMonthlySummary] = useState(null);
  const [categorySummary, setCategorySummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const prevExpensesLengthRef = useRef(expenses.length);

  const loadSummaries = async () => {
    setLoading(true);
    try {
      const [daily, monthly, category] = await Promise.all([
        loadDailySummary(selectedDate),
        loadMonthlySummary(selectedYear, selectedMonth),
        loadCategorySummary(selectedYear, selectedMonth)
      ]);
      setDailySummary(daily);
      setMonthlySummary(monthly);
      setCategorySummary(category);
    } catch (error) {
      console.error('Error loading summaries:', error);
    } finally {
      setLoading(false);
    }
  };

  // Reload summaries when date/month/year changes
  useEffect(() => {
    loadSummaries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, selectedMonth, selectedYear]);

  // Reload summaries when expenses are added/deleted (but not on every render)
  useEffect(() => {
    if (prevExpensesLengthRef.current !== expenses.length) {
      prevExpensesLengthRef.current = expenses.length;
      loadSummaries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expenses.length]);

  // Calculate today's total from expenses
  const today = new Date().toISOString().split('T')[0];
  const todayExpenses = expenses.filter(exp => {
    if (!exp || !exp.date) return false;
    const expDate = new Date(exp.date).toISOString().split('T')[0];
    return expDate === today;
  });
  const todayTotal = todayExpenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Today's Summary Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Today's Expenses</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Spent Today</p>
            <p className="text-3xl font-bold text-primary-600 mt-1">
              {formatCurrency(todayTotal)}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {todayExpenses.length} {todayExpenses.length === 1 ? 'expense' : 'expenses'}
            </p>
            {expenses.length === 0 && (
              <p className="text-xs text-gray-400 mt-2">No expenses added yet</p>
            )}
          </div>
          <div className="text-4xl">💰</div>
        </div>
      </div>

      {/* Daily Summary Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Daily Summary</h2>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        {loading ? (
          <div className="text-center py-4 text-gray-500">Loading...</div>
        ) : dailySummary ? (
          <div>
            <div className="mb-4">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-800">
                {formatCurrency(dailySummary.total)}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {dailySummary.count} {dailySummary.count === 1 ? 'expense' : 'expenses'}
              </p>
            </div>
            {Object.keys(dailySummary.categoryBreakdown || {}).length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">By Category:</p>
                <div className="space-y-2">
                  {Object.entries(dailySummary.categoryBreakdown).map(([category, amount]) => (
                    <div key={category} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 capitalize">{category}</span>
                      <span className="text-sm font-semibold text-gray-800">
                        {formatCurrency(amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4 text-gray-500">No expenses for this date</div>
        )}
      </div>

      {/* Monthly Summary Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Monthly Summary</h2>
          <div className="flex gap-2">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                <option key={month} value={month}>
                  {new Date(selectedYear, month - 1).toLocaleString('default', { month: 'long' })}
                </option>
              ))}
            </select>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
        {loading ? (
          <div className="text-center py-4 text-gray-500">Loading...</div>
        ) : monthlySummary ? (
          <div>
            <div className="mb-4">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-800">
                {formatCurrency(monthlySummary.total)}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {monthlySummary.count} {monthlySummary.count === 1 ? 'expense' : 'expenses'}
              </p>
            </div>
            {Object.keys(monthlySummary.categoryBreakdown || {}).length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">By Category:</p>
                <div className="space-y-2">
                  {Object.entries(monthlySummary.categoryBreakdown)
                    .sort((a, b) => b[1] - a[1])
                    .map(([category, amount]) => (
                      <div key={category} className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 capitalize">{category}</span>
                        <span className="text-sm font-semibold text-gray-800">
                          {formatCurrency(amount)}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4 text-gray-500">No expenses for this month</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

