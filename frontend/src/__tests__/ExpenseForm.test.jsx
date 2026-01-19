import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ExpenseForm from '../components/ExpenseForm';
import { ExpenseProvider } from '../context/ExpenseContext';
import { expenseAPI } from '../services/api';

// Mock the API
jest.mock('../services/api');

const renderWithProvider = (component) => {
  return render(<ExpenseProvider>{component}</ExpenseProvider>);
};

describe('ExpenseForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders form fields', () => {
    renderWithProvider(<ExpenseForm />);
    
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/amount/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    const user = userEvent.setup();
    renderWithProvider(<ExpenseForm />);

    const submitButton = screen.getByRole('button', { name: /add expense/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/date is required/i)).toBeInTheDocument();
      expect(screen.getByText(/amount is required/i)).toBeInTheDocument();
      expect(screen.getByText(/category is required/i)).toBeInTheDocument();
    });
  });

  it('validates amount is positive', async () => {
    const user = userEvent.setup();
    renderWithProvider(<ExpenseForm />);

    const amountInput = screen.getByLabelText(/amount/i);
    await user.type(amountInput, '-10');

    const submitButton = screen.getByRole('button', { name: /add expense/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/amount must be a positive number/i)).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    const mockExpense = {
      id: 1,
      date: '2024-01-15',
      amount: 100,
      category: 'grocery',
      description: 'Test'
    };

    expenseAPI.create.mockResolvedValue(mockExpense);
    renderWithProvider(<ExpenseForm />);

    const dateInput = screen.getByLabelText(/date/i);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const descriptionInput = screen.getByLabelText(/description/i);

    await user.type(dateInput, '2024-01-15');
    await user.type(amountInput, '100');
    await user.selectOptions(categorySelect, 'grocery');
    await user.type(descriptionInput, 'Test');

    const submitButton = screen.getByRole('button', { name: /add expense/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(expenseAPI.create).toHaveBeenCalledWith({
        date: '2024-01-15',
        amount: 100,
        category: 'grocery',
        description: 'Test'
      });
    });
  });
});

