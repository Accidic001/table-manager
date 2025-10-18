// components/DataTable/DataTable.tsx (Responsive version)
'use client';
import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Chip,
} from '@mui/material';
import { Edit, Delete, MoreVert } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setSortConfig, deleteRow, setEditingRow, setPagination } from '@/store/tableSlice';
import ConfirmationDialog from '@/components/UI/ConfirmationDialog';

const DataTable: React.FC = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { filteredData, columns, sortConfig, pagination, editingRows } = useSelector(
    (state: RootState) => state.table
  );
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; rowId: string | null }>({
    open: false,
    rowId: null,
  });
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const visibleColumns = columns.filter(col => col.visible);

  const handleSort = (columnId: string) => {
    const direction = sortConfig?.key === columnId && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    dispatch(setSortConfig({ key: columnId, direction }));
  };

  const handleEdit = (row: any) => {
    dispatch(setEditingRow({ id: row.id, data: { ...row } }));
  };

  const handleDelete = (rowId: string) => {
    setDeleteConfirm({ open: true, rowId });
  };

  const confirmDelete = () => {
    if (deleteConfirm.rowId) {
      dispatch(deleteRow(deleteConfirm.rowId));
    }
    setDeleteConfirm({ open: false, rowId: null });
  };

  const handleCellEdit = (rowId: string, field: string, value: any) => {
    const editingRow = editingRows[rowId];
    if (editingRow) {
      dispatch(setEditingRow({ id: rowId, data: { ...editingRow, [field]: value } }));
    }
  };

  // Apply sorting
  const sortedData = React.useMemo(() => {
    if (!sortConfig) return filteredData;
    
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  // Mobile Card View
  const MobileCardView = ({ row }: { row: any }) => (
    <Card 
      sx={{ 
        mb: 1, 
        border: expandedRow === row.id ? `2px solid ${theme.palette.primary.main}` : 'none'
      }}
      onClick={() => setExpandedRow(expandedRow === row.id ? null : row.id)}
    >
      <CardContent>
        <Stack spacing={1}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Typography variant="h6" component="div">
              {row.name}
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Tooltip title="Edit">
                <IconButton onClick={(e) => { e.stopPropagation(); handleEdit(row); }} size="small">
                  <Edit fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }} size="small">
                  <Delete fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
          
          <Typography color="text.secondary" variant="body2">
            {row.email}
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip label={`Age: ${row.age}`} size="small" variant="outlined" />
            <Chip label={row.role} size="small" color="primary" />
            {row.department && <Chip label={row.department} size="small" variant="outlined" />}
          </Box>

          {expandedRow === row.id && (
            <Box sx={{ mt: 1, pt: 1, borderTop: `1px solid ${theme.palette.divider}` }}>
              {visibleColumns
                .filter(col => !['name', 'email', 'age', 'role'].includes(col.id))
                .map(column => (
                  <Box key={column.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2" color="text.secondary">
                      {column.label}:
                    </Typography>
                    <Typography variant="body2">
                      {row[column.id] || '-'}
                    </Typography>
                  </Box>
                ))}
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );

  if (isMobile) {
    return (
      <>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Showing {sortedData.length} records
          </Typography>
          
          {sortedData
            .slice(
              pagination.currentPage * pagination.rowsPerPage,
              (pagination.currentPage + 1) * pagination.rowsPerPage
            )
            .map(row => (
              <MobileCardView key={row.id} row={row} />
            ))}
        </Box>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={sortedData.length}
          rowsPerPage={pagination.rowsPerPage}
          page={pagination.currentPage}
          onPageChange={(event, newPage) => 
            dispatch(setPagination({ ...pagination, currentPage: newPage }))
          }
          onRowsPerPageChange={(event) =>
            dispatch(setPagination({ currentPage: 0, rowsPerPage: parseInt(event.target.value, 10) }))
          }
        />

        <ConfirmationDialog
          open={deleteConfirm.open}
          title="Confirm Delete"
          message="Are you sure you want to delete this row? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteConfirm({ open: false, rowId: null })}
          confirmText="Delete"
          severity="error"
        />
      </>
    );
  }

  // Desktop Table View
  return (
    <>
      <Paper>
        <TableContainer sx={{ maxHeight: 'calc(100vh - 300px)' }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell width="120">Actions</TableCell>
                {visibleColumns.map(column => (
                  <TableCell
                    key={column.id}
                    onClick={() => column.sortable && handleSort(column.id)}
                    sx={{ 
                      cursor: column.sortable ? 'pointer' : 'default',
                      userSelect: 'none',
                      minWidth: column.id === 'email' ? 200 : 120
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {column.label}
                      {sortConfig?.key === column.id && (
                        <span>{sortConfig.direction === 'asc' ? ' ↑' : ' ↓'}</span>
                      )}
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedData
                .slice(
                  pagination.currentPage * pagination.rowsPerPage,
                  (pagination.currentPage + 1) * pagination.rowsPerPage
                )
                .map(row => (
                  <TableRow key={row.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title="Edit">
                          <IconButton onClick={() => handleEdit(row)} size="small">
                            <Edit fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton onClick={() => handleDelete(row.id)} size="small">
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                    {visibleColumns.map(column => (
                      <TableCell 
                        key={column.id}
                        onDoubleClick={() => column.editable && handleEdit(row)}
                        sx={{ cursor: column.editable ? 'pointer' : 'default' }}
                      >
                        {editingRows[row.id] ? (
                          <input
                            value={editingRows[row.id][column.id] || ''}
                            onChange={(e) => handleCellEdit(row.id, column.id, e.target.value)}
                            type={column.type}
                            style={{
                              border: '1px solid #ccc',
                              borderRadius: '4px',
                              padding: '4px 8px',
                              width: '100%',
                              fontSize: '14px'
                            }}
                          />
                        ) : (
                          row[column.id]
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={sortedData.length}
          rowsPerPage={pagination.rowsPerPage}
          page={pagination.currentPage}
          onPageChange={(event, newPage) => 
            dispatch(setPagination({ ...pagination, currentPage: newPage }))
          }
          onRowsPerPageChange={(event) =>
            dispatch(setPagination({ currentPage: 0, rowsPerPage: parseInt(event.target.value, 10) }))
          }
        />
      </Paper>

      <ConfirmationDialog
        open={deleteConfirm.open}
        title="Confirm Delete"
        message="Are you sure you want to delete this row? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ open: false, rowId: null })}
        confirmText="Delete"
        severity="error"
      />
    </>
  );
};

export default DataTable;