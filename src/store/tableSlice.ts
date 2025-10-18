
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableState, TableRow, ColumnConfig } from '@/types';

const initialState: TableState = {
  data: [],
  filteredData: [],
  columns: [
    { id: 'name', label: 'Name', visible: true, sortable: true, editable: true, type: 'text' },
    { id: 'email', label: 'Email', visible: true, sortable: true, editable: true, type: 'email' },
    { id: 'age', label: 'Age', visible: true, sortable: true, editable: true, type: 'number' },
    { id: 'role', label: 'Role', visible: true, sortable: true, editable: true, type: 'text' },
    { id: 'department', label: 'Department', visible: false, sortable: true, editable: true, type: 'text' },
    { id: 'location', label: 'Location', visible: false, sortable: true, editable: true, type: 'text' },
  ],
  searchTerm: '',
  sortConfig: null,
  pagination: {
    currentPage: 0,
    rowsPerPage: 10,
  },
  editingRows: {},
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setData: (state, action: PayloadAction<TableRow[]>) => {
      state.data = action.payload;
      state.filteredData = action.payload;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      
      if (!action.payload) {
        state.filteredData = state.data;
        return;
      }
      
      const searchLower = action.payload.toLowerCase();
      state.filteredData = state.data.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(searchLower)
        )
      );
    },
    setSortConfig: (state, action: PayloadAction<{ key: string; direction: 'asc' | 'desc' } | null>) => {
      state.sortConfig = action.payload;
    },
    setPagination: (state, action: PayloadAction<{ currentPage: number; rowsPerPage: number }>) => {
      state.pagination = action.payload;
    },
    updateColumns: (state, action: PayloadAction<ColumnConfig[]>) => {
      state.columns = action.payload;
    },
    addRow: (state, action: PayloadAction<TableRow>) => {
      state.data.push(action.payload);
      // Also update filteredData to include the new row if it matches search
      const searchLower = state.searchTerm.toLowerCase();
      if (!state.searchTerm || Object.values(action.payload).some(value =>
        String(value).toLowerCase().includes(searchLower)
      )) {
        state.filteredData.push(action.payload);
      }
    },
    updateRow: (state, action: PayloadAction<{ id: string; updates: Partial<TableRow> }>) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = { ...state.data[index], ...action.payload.updates };
        
        // Also update filteredData
        const filteredIndex = state.filteredData.findIndex(row => row.id === action.payload.id);
        if (filteredIndex !== -1) {
          state.filteredData[filteredIndex] = { ...state.filteredData[filteredIndex], ...action.payload.updates };
        }
      }
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      state.data = state.data.filter(row => row.id !== action.payload);
      state.filteredData = state.filteredData.filter(row => row.id !== action.payload);
    },
    setEditingRow: (state, action: PayloadAction<{ id: string; data: TableRow }>) => {
      state.editingRows[action.payload.id] = action.payload.data;
    },
    clearEditingRow: (state, action: PayloadAction<string>) => {
      delete state.editingRows[action.payload];
    },
    saveEditingRows: (state) => {
      Object.entries(state.editingRows).forEach(([id, data]) => {
        const index = state.data.findIndex(row => row.id === id);
        if (index !== -1) {
          state.data[index] = data;
          
          // Also update filteredData
          const filteredIndex = state.filteredData.findIndex(row => row.id === id);
          if (filteredIndex !== -1) {
            state.filteredData[filteredIndex] = data;
          }
        }
      });
      state.editingRows = {};
    },
    cancelEditingRows: (state) => {
      state.editingRows = {};
    },
  },
});

export const {
  setData,
  setSearchTerm,
  setSortConfig,
  setPagination,
  updateColumns,
  addRow,
  updateRow,
  deleteRow,
  setEditingRow,
  clearEditingRow,
  saveEditingRows,
  cancelEditingRows,
} = tableSlice.actions;

export default tableSlice.reducer;