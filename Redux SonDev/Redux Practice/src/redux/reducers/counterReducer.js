// (state, action) => newSate
// not modify the existing state, immutable updates

const initialState = {
  money: 0,
};

const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case "DEPOSIT":
      return {
        ...state,
        money: state.money + action.payload,
      };
    case "WITHDRAW":
      return {
        ...state,
        money: state.money - action.payload,
      };
    default:
      return state;
  }
};

export default counterReducer;
