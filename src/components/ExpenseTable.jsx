import React from 'react';

function ExpenseTable(props) {
  const expenses = props.expenses;
  const onDelete = props.onDelete;

  return (
    <table>
      <thead>
        <tr>
          <th>Nom</th>
          <th>Montant</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((item, index) => (
          <tr key={index}>
            <td>{item.name}</td>
            <td>{item.amount}</td>
            <td>
              <button onClick={() => onDelete(index)}>Supprimer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseTable;
