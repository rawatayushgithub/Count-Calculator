import { createSlice } from "@reduxjs/toolkit";
const counterSlice = createSlice({
  name: "counter",
  initialState: { counterValue: 0 },
  reducers: {
    increment: (state, action) => {
      state.counterValue += 1;
    },
    decrement: (state, action) => {
      state.counterValue -= 1;
    },
    add: (state, action) => {
      state.counterValue += Number(action.payload);
    },
    subtract: (state, action) => {
      state.counterValue -= Number(action.payload);
    },
  },
});

export const counterAction = counterSlice.actions;
export default counterSlice;
