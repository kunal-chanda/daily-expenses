import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Dashboard from '../components/Dashboard';
import { ExpenseProvider } from '../context/ExpenseContext';
import { expenseAPI } from '../services/api';

jest.mock('../services/api');

const renderWithProvider = (component) => {
  return render(<ExpenseProvider>{component}</ExpenseProvider>);
};

describe('Dashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders dashboard sections', () => {
    expenseAPI.getAll.mockResolvedValue([]);
    expenseAPI.getDailySummary.mockResolvedValue({
      date: '2024-01-15',
      total: 100,
      count: 1,
      categoryBreakdown: {}
    });
    expenseAPI.getMonthlySummary.mockResolvedValue({
      year: 2024,
      month: 1,
      total: 500,
      count: 5,
      categoryBreakdown: {}
    });
    expenseAPI.getCategorySummary.mockResolvedValue({
      year: 2024,
      month: 1,
      categorySummary: {}
    });

    renderWithProvider(<Dashboard />);

    expect(screen.getByText(/today's expenses/i)).toBeInTheDocument();
    expect(screen.getByText(/daily summary/i)).toBeInTheDocument();
    expect(screen.getByText(/monthly summary/i)).toBeInTheDocument();
  });

  it('displays today\'s total', async () => {
    expenseAPI.getAll.mockResolvedValue([
      {
        id: 1,
        date: new Date().toISOString(),
        amount: 50,
        category: 'grocery',
        description: 'Test'
      }
    ]);
    expenseAPI.getDailySummary.mockResolvedValue({
      date: new Date().toISOString().split('T')[0],
      total: 50,
      count: 1,
      categoryBreakdown: {}
    });
    expenseAPI.getMonthlySummary.mockResolvedValue({
      year: 2024,
      month: 1,
      total: 50,
      count: 1,
      categoryBreakdown: {}
    });
    expenseAPI.getCategorySummary.mockResolvedValue({
      year: 2024,
      month: 1,
      categorySummary: {}
    });

    renderWithProvider(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText(/₹50.00/i)).toBeInTheDocument();
    });
  });
});

