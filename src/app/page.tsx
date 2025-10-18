
'use client';
import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Button,
  Alert,
  Snackbar,
  useTheme,
  useMediaQuery,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Upload, Download, Settings } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from '@/components/DataTable/DataTable';
import TableToolbar from '@/components/DataTable/TableToolbar';
import ColumnManager from '@/components/DataTable/ColumnManager';
import { importCSV, exportCSV } from '@/lib/utils';
import { setData } from '@/store/tableSlice';
import { RootState } from '@/store';

const presetData = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 28,
    role: 'Frontend Developer',
    department: 'Engineering',
    location: 'New York'
  },
  {
    id: '2', 
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    age: 32,
    role: 'UX Designer',
    department: 'Design',
    location: 'San Francisco'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com', 
    age: 45,
    role: 'Product Manager',
    department: 'Product',
    location: 'Chicago'
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    age: 29,
    role: 'Backend Developer',
    department: 'Engineering', 
    location: 'Austin'
  },
  {
    id: '5',
    name: 'David Brown',
    email: 'david.brown@example.com',
    age: 35,
    role: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Seattle'
  },
  {
    id: '6',
    name: 'Emily Chen',
    email: 'emily.chen@example.com',
    age: 26,
    role: 'Full Stack Developer',
    department: 'Engineering',
    location: 'Boston'
  },
  {
    id: '7',
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@example.com',
    age: 31,
    role: 'Data Scientist',
    department: 'Data Science',
    location: 'Miami'
  },
  {
    id: '8',
    name: 'Lisa Thompson',
    email: 'lisa.thompson@example.com',
    age: 29,
    role: 'QA Engineer',
    department: 'Quality Assurance',
    location: 'Denver'
  },
  {
    id: '9',
    name: 'Kevin Zhang',
    email: 'kevin.zhang@example.com',
    age: 33,
    role: 'Technical Lead',
    department: 'Engineering',
    location: 'Portland'
  },
  {
    id: '10',
    name: 'Maria Garcia',
    email: 'maria.garcia@example.com',
    age: 27,
    role: 'Product Designer',
    department: 'Design',
    location: 'Los Angeles'
  }
];

export default function Home() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { data, columns } = useSelector((state: RootState) => state.table);
  const [columnManagerOpen, setColumnManagerOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  // Auto-load sample data on first visit
  useEffect(() => {
    if (data.length === 0) {
      dispatch(setData(presetData));
      setShowWelcome(true);
    }
  }, [data.length, dispatch]);

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        setImportError(null);
        const importedData = await importCSV(file);
        
        if (importedData.length > 0) {
          const firstRow = importedData[0];
          if (!firstRow.name || !firstRow.email) {
            setImportError('CSV must contain at least "name" and "email" columns');
            return;
          }
        }
        
        dispatch(setData(importedData));
        setShowWelcome(true);
      } catch (error) {
        setImportError('Error importing CSV file. Please check the format.');
        console.error('Import error:', error);
      }
      
      event.target.value = '';
    }
  };

  const handleExport = () => {
    try {
      exportCSV(data, columns);
    } catch (error) {
      setImportError('Error exporting CSV file');
      console.error('Export error:', error);
    }
  };

  const handleCloseSnackbar = () => {
    setShowWelcome(false);
    setImportError(null);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container 
        maxWidth="xl" 
        sx={{ 
          py: { xs: 2, sm: 3, md: 4 },
          px: { xs: 1, sm: 2, md: 3 } 
        }}
      >
        <Box sx={{ my: { xs: 1, sm: 2 } }}>
          <TableToolbar />
          
          {/* Action Buttons - Responsive */}
          <Box sx={{ 
            mb: 3, 
            display: 'flex', 
            gap: 1, 
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: { xs: 'center', sm: 'flex-start' }
          }}>
            {isMobile ? (
              <>
                <Tooltip title="Import CSV">
                  <IconButton
                    component="label"
                    color="primary"
                    size="medium"
                  >
                    <Upload />
                    <input
                      type="file"
                      accept=".csv"
                      hidden
                      onChange={handleImport}
                    />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Export CSV">
                  <IconButton
                    onClick={handleExport}
                    disabled={data.length === 0}
                    color="primary"
                    size="medium"
                  >
                    <Download />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Manage Columns">
                  <IconButton
                    onClick={() => setColumnManagerOpen(true)}
                    color="primary"
                    size="medium"
                  >
                    <Settings />
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              <>
                <Button
                  component="label"
                  startIcon={<Upload />}
                  variant="outlined"
                  size="medium"
                >
                  Import CSV
                  <input
                    type="file"
                    accept=".csv"
                    hidden
                    onChange={handleImport}
                  />
                </Button>
                
                <Button
                  startIcon={<Download />}
                  variant="outlined"
                  onClick={handleExport}
                  disabled={data.length === 0}
                  size="medium"
                >
                  Export CSV
                </Button>
                
                <Button
                  startIcon={<Settings />}
                  variant="outlined"
                  onClick={() => setColumnManagerOpen(true)}
                  size="medium"
                >
                  Manage Columns
                </Button>
              </>
            )}
          </Box>

          <DataTable />

          <ColumnManager
            open={columnManagerOpen}
            onClose={() => setColumnManagerOpen(false)}
          />

          {/* Snackbars */}
          <Snackbar 
            open={showWelcome} 
            autoHideDuration={4000}
            onClose={handleCloseSnackbar}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          >
            <Alert 
              severity="info" 
              onClose={handleCloseSnackbar}
              sx={{ width: '100%' }}
            >
              {data.length > 0 
                ? `Loaded ${data.length} records successfully!`
                : 'Sample data loaded! Try searching, sorting, and editing the table.'
              }
            </Alert>
          </Snackbar>

          <Snackbar 
            open={!!importError} 
            autoHideDuration={6000}
            onClose={handleCloseSnackbar}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          >
            <Alert 
              severity="error" 
              onClose={handleCloseSnackbar}
              sx={{ width: '100%' }}
            >
              {importError}
            </Alert>
          </Snackbar>
        </Box>
      </Container>
    </Box>
  );
}