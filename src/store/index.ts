// toolkit's type definitions sometimes confuse tsc; silence errors
// @ts-ignore
import { configureStore } from '@reduxjs/toolkit';
import resumeReducer from './slices/resumeSlice';
import templateReducer from './slices/templateSlice';
import styleReducer from './slices/styleSlice';

export const store = configureStore({
  reducer: {
    resume: resumeReducer,
    template: templateReducer,
    style: styleReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
