import { configureStore } from '@reduxjs/toolkit';
import taskReducer from './taskSlice';

// REQUIREMENT 2: Create a Redux store mapping our custom task slice reducer
export const store = configureStore({
  reducer: {
    tasks: taskReducer
  }
});