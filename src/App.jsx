import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setBudget, addExpense, deleteExpense } from './Redux/ActionsCreators';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BudgetForm from './components/BudgetForm';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';
import './App.css';

function App() {
  const budget = useSelector((state) => state.budget.budget);
  const expenses = useSelector((state) => state.expenses.expenses);
  const dispatch = useDispatch();

  return (
    <div className="App">
      <div className="color-bar">
        <div className="color-box red" />
        <div className="color-box orange" />
        <div className="color-box yellow" />
        <div className="color-box green" />
        <div className="color-box blue" />
        <div className="color-box purple" />
      </div>
      <Header title="CALCULATEUR DE BUDGET" />
      <SummaryCards budget={budget} expenses={expenses} />
      <BudgetForm onSetBudget={(value) => dispatch(setBudget(value))} />
      <ExpenseForm onAddExpense={(value) => dispatch(addExpense(value))} />
      <ExpenseTable expenses={expenses} onDelete={(index) => dispatch(deleteExpense(index))} />
    </div>
  );
}

export default App;
