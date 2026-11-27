const initial_state = {
  budget: 0
};

const budgetReducer = (state = initial_state, action) => {
  switch (action.type) {
    case 'SET_BUDGET':
      return { ...state, budget: action.payload };
    default:
      return state;
  }
};

export default budgetReducer;
