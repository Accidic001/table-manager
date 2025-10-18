
export interface TableRow {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  department?: string;
  location?: string;
  [key: string]: any;
}

export interface ColumnConfig {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
  editable: boolean;
  type?: 'text' | 'number' | 'email';
}

export interface TableState {
  data: TableRow[];
  filteredData: TableRow[];
  columns: ColumnConfig[];
  searchTerm: string;
  sortConfig: {
    key: string;
    direction: 'asc' | 'desc';
  } | null;
  pagination: {
    currentPage: number;
    rowsPerPage: number;
  };
  editingRows: { [key: string]: TableRow };
}

// types/index.ts
export interface TableState {
  data: TableRow[];
  filteredData: TableRow[];  // This is crucial for search
  columns: ColumnConfig[];
  searchTerm: string;
  sortConfig: {
    key: string;
    direction: 'asc' | 'desc';
  } | null;
  pagination: {
    currentPage: number;
    rowsPerPage: number;
  };
  editingRows: { [key: string]: TableRow };
}