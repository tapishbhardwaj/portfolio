import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProjectCategory } from '../../types/portfolio';

interface ProjectState {
  activeFilter: ProjectCategory;
  searchQuery: string;
  selectedProjectId: string | null;
}

const initialState: ProjectState = {
  activeFilter: 'All',
  searchQuery: '',
  selectedProjectId: null,
};

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setActiveFilter(state, action: PayloadAction<ProjectCategory>) {
      state.activeFilter = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    resetFilters(state) {
      state.activeFilter = 'All';
      state.searchQuery = '';
    },
    openProjectModal(state, action: PayloadAction<string>) {
      state.selectedProjectId = action.payload;
    },
    closeProjectModal(state) {
      state.selectedProjectId = null;
    },
  },
});

export const {
  setActiveFilter,
  setSearchQuery,
  resetFilters,
  openProjectModal,
  closeProjectModal,
} = projectSlice.actions;

export default projectSlice.reducer;
