import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    money: 0,
  },
  reducers: {
    depositCountAction: (state, action) => {
      // type: 'counter/depositCountAction, payload'
      state.money += action.payload;
    },
    withdrawCountAction: (state, action) => {
      state.money -= action.payload;
    },
  },
});

const { reducer, actions } = counterSlice;
export const { depositCountAction, withdrawCountAction } = actions;
export default reducer;
