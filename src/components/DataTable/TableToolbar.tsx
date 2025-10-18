// components/DataTable/TableToolbar.tsx
'use client';
import React from 'react';
import {
  Toolbar,
  TextField,
  InputAdornment,
  Button,
  ButtonGroup,
  Box,
  Typography,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { 
  Search, 
  Save, 
  Cancel, 
  CloudDownload, 
  Refresh,
  Upload,
  Download,
  Settings 
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setSearchTerm, saveEditingRows, cancelEditingRows, setData } from '@/store/tableSlice';
import ThemeToggle from '@/components/UI/ThemeToggle';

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

const TableToolbar: React.FC = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const { searchTerm, editingRows, data } = useSelector((state: RootState) => state.table);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(event.target.value));
  };

  const handleSaveAll = () => {
    dispatch(saveEditingRows());
  };

  const handleCancelAll = () => {
    dispatch(cancelEditingRows());
  };

  const loadSampleData = () => {
    dispatch(setData(presetData));
  };

  const clearData = () => {
    dispatch(setData([]));
  };

  return (
    <Toolbar 
      sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        py: 2,
        px: '0 !important',
        flexWrap: 'wrap',
      }}
    >
      {/* Left side - Title and Search */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: { xs: 'flex-start', sm: 'center' }, 
        gap: 2,
        width: { xs: '100%', sm: 'auto' },
        flexDirection: { xs: 'column', sm: 'row' },
        order: { xs: 2, sm: 1 }
      }}>
        <Typography 
          variant="h6" 
          component="h1"
          sx={{ 
            display: { xs: 'block', sm: 'block' },
            fontSize: { xs: '1.1rem', sm: '1.25rem' }
          }}
        >
          Data Table Manager
        </Typography>
        
        <TextField
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
          size="small"
          sx={{ 
            width: { xs: '100%', sm: 250, md: 300 },
            minWidth: { xs: '100%', sm: 250 },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        {/* Preset Data Buttons - Hidden on mobile */}
        {!isMobile && (
          <ButtonGroup size="small" sx={{ display: { xs: 'none', sm: 'flex' } }}>
            <Button 
              startIcon={<CloudDownload />} 
              onClick={loadSampleData}
              variant="outlined"
              disabled={data.length > 0}
            >
              {isTablet ? 'Sample' : 'Load Sample'}
            </Button>
            <Button 
              startIcon={<Refresh />} 
              onClick={clearData}
              color="warning"
              variant="outlined"
              disabled={data.length === 0}
            >
              {isTablet ? 'Clear' : 'Clear Data'}
            </Button>
          </ButtonGroup>
        )}
      </Box>

      {/* Right side - Controls */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1,
        width: { xs: '100%', sm: 'auto' },
        justifyContent: { xs: 'space-between', sm: 'flex-end' },
        order: { xs: 1, sm: 2 }
      }}>
        {/* Edit Controls - Only show when editing */}
        {Object.keys(editingRows).length > 0 && (
          <ButtonGroup variant="contained" size="small" sx={{ mr: 1 }}>
            {isMobile ? (
              <>
                <Tooltip title="Save All">
                  <IconButton onClick={handleSaveAll} color="success" size="small">
                    <Save />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Cancel All">
                  <IconButton onClick={handleCancelAll} color="warning" size="small">
                    <Cancel />
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              <>
                <Button 
                  startIcon={<Save />} 
                  onClick={handleSaveAll}
                  color="success"
                  size="small"
                >
                  Save All
                </Button>
                <Button 
                  startIcon={<Cancel />} 
                  onClick={handleCancelAll}
                  color="warning"
                  size="small"
                >
                  Cancel All
                </Button>
              </>
            )}
          </ButtonGroup>
        )}

        {/* Mobile Preset Buttons */}
        {isMobile && (
          <ButtonGroup size="small">
            <Tooltip title="Load Sample Data">
              <IconButton 
                onClick={loadSampleData}
                disabled={data.length > 0}
                size="small"
              >
                <CloudDownload />
              </IconButton>
            </Tooltip>
            <Tooltip title="Clear Data">
              <IconButton 
                onClick={clearData}
                color="warning"
                disabled={data.length === 0}
                size="small"
              >
                <Refresh />
              </IconButton>
            </Tooltip>
          </ButtonGroup>
        )}

        {/* Theme Toggle */}
        <ThemeToggle />
      </Box>
    </Toolbar>
  );
};

export default TableToolbar;