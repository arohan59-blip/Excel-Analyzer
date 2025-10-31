import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Chart, ChartConfig } from '../../types';

interface ChartState {
  charts: Chart[];
  currentChart: Chart | null;
  isGenerating: boolean;
}

const initialState: ChartState = {
  charts: [],
  currentChart: null,
  isGenerating: false,
};

const chartSlice = createSlice({
  name: 'charts',
  initialState,
  reducers: {
    setGenerating: (state, action: PayloadAction<boolean>) => {
      state.isGenerating = action.payload;
    },
    addChart: (state, action: PayloadAction<Chart>) => {
      state.charts.unshift(action.payload);
    },
    updateChart: (state, action: PayloadAction<Chart>) => {
      const index = state.charts.findIndex(chart => chart.id === action.payload.id);
      if (index !== -1) {
        state.charts[index] = action.payload;
      }
    },
    removeChart: (state, action: PayloadAction<string>) => {
      state.charts = state.charts.filter(chart => chart.id !== action.payload);
    },
    setCurrentChart: (state, action: PayloadAction<Chart | null>) => {
      state.currentChart = action.payload;
    },
  },
});

export const { setGenerating, addChart, updateChart, removeChart, setCurrentChart } = chartSlice.actions;
export default chartSlice.reducer;