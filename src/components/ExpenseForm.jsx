import React from 'react';
import { useState } from 'react';

function ExpenseForm(props) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    props.onAddExpense({ name: name, amount: Number(amount) });
    setName('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Dépense"
      />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Montant"
      />
      <button type="submit">Ajouter dépense</button>
    </form>
  );
}

export default ExpenseForm;
