
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { TableRow, ColumnConfig } from '@/types';

export const importCSV = (file: File): Promise<TableRow[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const data = results.data as TableRow[];
        // Add unique IDs
        const dataWithIds = data.map((row, index) => ({
          ...row,
          id: `row-${Date.now()}-${index}`,
          age: typeof row.age === 'number' ? row.age : parseInt(String(row.age) || '0', 10),
        }));
        resolve(dataWithIds);
      },
      error: (error) => reject(error),
    });
  });
};

export const exportCSV = (data: TableRow[], columns: ColumnConfig[]) => {
  const visibleColumns = columns.filter(col => col.visible);
  const headers = visibleColumns.map(col => col.label);
  
  const csvData = data.map(row =>
    visibleColumns.map(col => row[col.id] || '')
  );

  const csv = Papa.unparse({
    fields: headers,
    data: csvData,
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, `table-export-${new Date().toISOString().split('T')[0]}.csv`);
};