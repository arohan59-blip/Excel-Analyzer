import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ExcelFile, AIInsight } from '../../types';

interface DataState {
  currentFile: ExcelFile | null;
  files: ExcelFile[];
  insights: AIInsight[];
  isProcessing: boolean;
}

const initialState: DataState = {
  currentFile: null,
  files: [],
  insights: [],
  isProcessing: false,
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setProcessing: (state, action: PayloadAction<boolean>) => {
      state.isProcessing = action.payload;
    },
    setCurrentFile: (state, action: PayloadAction<ExcelFile>) => {
      state.currentFile = action.payload;
    },
    addFile: (state, action: PayloadAction<ExcelFile>) => {
      state.files.unshift(action.payload);
    },
    removeFile: (state, action: PayloadAction<string>) => {
      state.files = state.files.filter(file => file.id !== action.payload);
      if (state.currentFile?.id === action.payload) {
        state.currentFile = null;
      }
    },
    addInsight: (state, action: PayloadAction<AIInsight>) => {
      state.insights.unshift(action.payload);
    },
  },
});

export const { setProcessing, setCurrentFile, addFile, removeFile, addInsight } = dataSlice.actions;
export default dataSlice.reducer;