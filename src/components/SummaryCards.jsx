import React from 'react';

function SummaryCards(props) {
  const budget = props.budget;
  const expenses = props.expenses;
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const ecart = budget - totalExpenses;
  const style = {
    background: ecart >= 0 ? '#5cf69e' : '#ef4444',
    border: ecart >= 0 ? '5px solid #29e379' : '5px solid #be123cff'
  };

  return (
    <div>
      <div>💰 Budget total : {budget}</div>
      <div>💸 Dépenses totales : {totalExpenses}</div>
      <div style={style}>⚖️ Écart : {ecart}</div>
    </div>
  );
}

export default SummaryCards;
