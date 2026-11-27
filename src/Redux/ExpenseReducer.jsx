const initial_state = {
  expenses: []
};

const expenseReducer = (state = initial_state, action) => {
  switch (action.type) {
    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter((item, index) => index !== action.payload)
      };
    default:
      return state;
  }
};

export default expenseReducer;
