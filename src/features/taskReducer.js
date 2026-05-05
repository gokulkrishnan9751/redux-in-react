import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
  name:""
};

const taskSlice = createSlice({
  name: "TaskMangement",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: state.tasks.length + 1,
        task: action.payload,
        completed: false
      }); 
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    }
  }
});

export const { addTask, toggleTask, deleteTask } = taskSlice.actions;

export default taskSlice.reducer;