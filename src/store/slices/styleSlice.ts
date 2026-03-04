import { createSlice } from '@reduxjs/toolkit';

export interface StyleState {
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  backgroundColor: string;
  fontFamily: string;
}

const initialState: StyleState = {
  primaryColor: '#ec008c',
  secondaryColor: '#fc6767',
  textColor: '#000000',
  backgroundColor: '#ffffff',
  fontFamily: 'sans-serif',
};

const styleSlice = createSlice({
  name: 'style',
  initialState,
  reducers: {
    setPrimaryColor(state: StyleState, action: any) {
      state.primaryColor = action.payload;
    },
    setSecondaryColor(state: StyleState, action: any) {
      state.secondaryColor = action.payload;
    },
    setTextColor(state: StyleState, action: any) {
      state.textColor = action.payload;
    },
    setBackgroundColor(state: StyleState, action: any) {
      state.backgroundColor = action.payload;
    },
    setFontFamily(state: StyleState, action: any) {
      state.fontFamily = action.payload;
    },
    setTheme(state: StyleState, action: any) {
      return { ...state, ...action.payload } as StyleState;
    },
  },
});

export const {
  setPrimaryColor,
  setSecondaryColor,
  setTextColor,
  setBackgroundColor,
  setFontFamily,
  setTheme,
} = styleSlice.actions;
export default styleSlice.reducer;
