import { createSlice } from '@reduxjs/toolkit';

export type TemplateKey = string;

interface TemplateState {
  selected: TemplateKey;
}

const initialState: TemplateState = {
  selected: 'templateOne',
};

const templateSlice = createSlice({
  name: 'template',
  initialState,
  reducers: {
    selectTemplate(state: TemplateState, action: any) {
      state.selected = action.payload;
    },
  },
});

export const { selectTemplate } = templateSlice.actions;
export default templateSlice.reducer;
