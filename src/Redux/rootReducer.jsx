import { combineReducers } from 'redux';
import budgetReducer from './BudgetReducer';
import expenseReducer from './ExpenseReducer';

const rootReducer = combineReducers({
  budget: budgetReducer,
  expenses: expenseReducer
});

export default rootReducer;
