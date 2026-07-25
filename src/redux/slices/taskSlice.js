import { createSlice } from "@reduxjs/toolkit";

const savedTasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

const initialState = {
  tasks: savedTasks,
};

const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const taskSlice = createSlice({
  name: "tasks",

  initialState,

  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
      saveTasks(state.tasks);
    },

    updateTask: (state, action) => {
      const index = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );

      if (index !== -1) {
        state.tasks[index] = action.payload;
        saveTasks(state.tasks);
      }
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(
        (task) => task.id !== action.payload
      );

      saveTasks(state.tasks);
    },

    setTasks: (state, action) => {
      state.tasks = action.payload;
      saveTasks(state.tasks);
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  setTasks,
} = taskSlice.actions;

export default taskSlice.reducer;