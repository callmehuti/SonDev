import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./reducers/counterReducer";
import counterSlice from "./slices/countSlice";

const store = configureStore({
  reducer: {
    countData: counterReducer,
    countSliceData: counterSlice,
  },
  devTools: true,
});

export default store;
