import { createSlice } from "@reduxjs/toolkit";

const privacySlice = createSlice({
  name: "privacy",
  initialState: false,
  reducers: {
    toogle: (state, action) => {
      console.log("Privacy is called from store");
      return (state = !state);
    },
  },
});

export const privacyActions = privacySlice.actions;
export default privacySlice;




