import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ColorMode = 'light' | 'dark';

interface UiState {
  sidebarOpen: boolean;
  colorMode: ColorMode;
}

const getInitialColorMode = (): ColorMode => {
  const stored = localStorage.getItem('insightflow-color-mode');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const initialState: UiState = {
  sidebarOpen: false,
  colorMode: getInitialColorMode(),
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setColorMode: (state, action: PayloadAction<ColorMode>) => {
      state.colorMode = action.payload;
      localStorage.setItem('insightflow-color-mode', action.payload);
    },
    toggleColorMode: (state) => {
      state.colorMode = state.colorMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('insightflow-color-mode', state.colorMode);
    },
  },
});

export const { toggleSidebar, setSidebarOpen, setColorMode, toggleColorMode } = uiSlice.actions;
export default uiSlice.reducer;
