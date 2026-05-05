import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  save: [],
};

const saveSlicer = createSlice({
  name: "saveSlicer",
  initialState,
  reducers: {
    handleSave: (state, action) => {
      const exists = state.save.includes(action.payload);
      if (exists) {
        state.save = state.save.filter((id) => id !== action.payload);
      } else {
        state.save.push(action.payload);
      }
    },
  },
});

export const { handleSave } = saveSlicer.actions;
export default saveSlicer.reducer;
