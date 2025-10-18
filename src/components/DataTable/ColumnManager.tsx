
'use client';
import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Checkbox,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { DragIndicator } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateColumns } from '@/store/tableSlice';
import { DragDropContext, Droppable, Draggable, DroppableProvided, DraggableProvided } from '@hello-pangea/dnd';

interface ColumnManagerProps {
  open: boolean;
  onClose: () => void;
}

const ColumnManager: React.FC<ColumnManagerProps> = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { columns } = useSelector((state: RootState) => state.table);

  const handleToggle = (columnId: string) => {
    const updatedColumns = columns.map(col =>
      col.id === columnId ? { ...col, visible: !col.visible } : col
    );
    dispatch(updateColumns(updatedColumns));
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(columns);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    dispatch(updateColumns(items));
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      fullScreen={isMobile}
    >
      <DialogTitle sx={{ 
        fontSize: isMobile ? '1.25rem' : '1.5rem',
        pb: 1
      }}>
        Manage Columns
      </DialogTitle>
      <DialogContent sx={{ p: 0 }}>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="columns">
            {(provided: DroppableProvided) => (
              <List 
                {...provided.droppableProps} 
                ref={provided.innerRef}
                sx={{ pt: 0 }}
              >
                {columns.map((column, index) => (
                  <Draggable key={column.id} draggableId={column.id} index={index}>
                    {(provided: DraggableProvided) => (
                      <ListItem
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        sx={{
                          borderBottom: `1px solid ${theme.palette.divider}`,
                          '&:last-child': { borderBottom: 'none' }
                        }}
                      >
                        <IconButton 
                          {...provided.dragHandleProps}
                          size={isMobile ? "medium" : "small"}
                        >
                          <DragIndicator fontSize={isMobile ? "medium" : "small"} />
                        </IconButton>
                        <ListItemText 
                          primary={column.label}
                          primaryTypographyProps={{
                            fontSize: isMobile ? '1rem' : '0.875rem'
                          }}
                        />
                        <ListItemSecondaryAction>
                          <Checkbox
                            edge="end"
                            checked={column.visible}
                            onChange={() => handleToggle(column.id)}
                            size={isMobile ? "medium" : "small"}
                          />
                        </ListItemSecondaryAction>
                      </ListItem>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </List>
            )}
          </Droppable>
        </DragDropContext>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button 
          onClick={onClose} 
          variant="contained"
          fullWidth={isMobile}
          size={isMobile ? "large" : "medium"}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ColumnManager;