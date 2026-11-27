import React from 'react';
import { useState } from 'react';

function BudgetForm(props) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    props.onSetBudget(Number(value));
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Budget"
      />
      <button type="submit">Ajouter budget</button>
    </form>
  );
}

export default BudgetForm;
