import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { expenseAPI } from '../services/api';

const ExpenseContext = createContext();

// Action types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_EXPENSES: 'SET_EXPENSES',
  ADD_EXPENSE: 'ADD_EXPENSE',
  UPDATE_EXPENSE: 'UPDATE_EXPENSE',
  DELETE_EXPENSE: 'DELETE_EXPENSE',
  SET_DAILY_SUMMARY: 'SET_DAILY_SUMMARY',
  SET_MONTHLY_SUMMARY: 'SET_MONTHLY_SUMMARY',
  SET_CATEGORY_SUMMARY: 'SET_CATEGORY_SUMMARY'
};

// Initial state
const initialState = {
  expenses: [],
  dailySummary: null,
  monthlySummary: null,
  categorySummary: null,
  loading: false,
  error: null
};

// Reducer
const expenseReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    case ACTIONS.SET_EXPENSES:
      return { ...state, expenses: action.payload, loading: false, error: null };
    case ACTIONS.ADD_EXPENSE:
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case ACTIONS.UPDATE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.map(exp =>
          exp.id === action.payload.id ? action.payload : exp
        )
      };
    case ACTIONS.DELETE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.filter(exp => exp.id !== action.payload)
      };
    case ACTIONS.SET_DAILY_SUMMARY:
      return { ...state, dailySummary: action.payload };
    case ACTIONS.SET_MONTHLY_SUMMARY:
      return { ...state, monthlySummary: action.payload };
    case ACTIONS.SET_CATEGORY_SUMMARY:
      return { ...state, categorySummary: action.payload };
    default:
      return state;
  }
};

// Provider component
export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  // Load all expenses
  const loadExpenses = async () => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const expenses = await expenseAPI.getAll();
      dispatch({ type: ACTIONS.SET_EXPENSES, payload: expenses || [] });
    } catch (error) {
      console.error('Error loading expenses:', error);
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      dispatch({ type: ACTIONS.SET_EXPENSES, payload: [] }); // Set empty array on error
    }
  };

  // Add expense
  const addExpense = async (expenseData) => {
    try {
      const newExpense = await expenseAPI.create(expenseData);
      dispatch({ type: ACTIONS.ADD_EXPENSE, payload: newExpense });
      return newExpense;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Update expense
  const updateExpense = async (id, expenseData) => {
    try {
      const updatedExpense = await expenseAPI.update(id, expenseData);
      dispatch({ type: ACTIONS.UPDATE_EXPENSE, payload: updatedExpense });
      return updatedExpense;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await expenseAPI.delete(id);
      dispatch({ type: ACTIONS.DELETE_EXPENSE, payload: id });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Load daily summary
  const loadDailySummary = async (date) => {
    try {
      const summary = await expenseAPI.getDailySummary(date);
      dispatch({ type: ACTIONS.SET_DAILY_SUMMARY, payload: summary });
      return summary;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Load monthly summary
  const loadMonthlySummary = async (year, month) => {
    try {
      const summary = await expenseAPI.getMonthlySummary(year, month);
      dispatch({ type: ACTIONS.SET_MONTHLY_SUMMARY, payload: summary });
      return summary;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Load category summary
  const loadCategorySummary = async (year, month) => {
    try {
      const summary = await expenseAPI.getCategorySummary(year, month);
      dispatch({ type: ACTIONS.SET_CATEGORY_SUMMARY, payload: summary });
      return summary;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Load expenses on mount
  useEffect(() => {
    loadExpenses();
  }, []);

  const value = {
    ...state,
    loadExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
    loadDailySummary,
    loadMonthlySummary,
    loadCategorySummary
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};

// Custom hook
export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within ExpenseProvider');
  }
  return context;
};

