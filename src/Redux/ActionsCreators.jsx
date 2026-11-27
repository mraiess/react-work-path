import { SET_BUDGET, ADD_EXPENSE, DELETE_EXPENSE } from './ActionsTypes';

export const setBudget = (budget) => {
  return { type: SET_BUDGET, payload: budget };
};

export const addExpense = (expense) => {
  return { type: ADD_EXPENSE, payload: expense };
};

export const deleteExpense = (index) => {
  return { type: DELETE_EXPENSE, payload: index };
};
