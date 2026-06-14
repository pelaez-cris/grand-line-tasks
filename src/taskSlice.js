import { createSlice } from '@reduxjs/toolkit';

// REQUIREMENT 3: Create a Redux slice named taskSlice
export const taskSlice = createSlice({
  name: 'taskSlice',
  initialState: {
    list: []
  },
  reducers: {
    // Action handler to safely append valid tasks to the state array
    addTask: (state, action) => {
      state.list.push({
        id: Date.now(),
        text: action.payload
      });
    }
  }
});

export const { addTask } = taskSlice.actions;
export default taskSlice.reducer;