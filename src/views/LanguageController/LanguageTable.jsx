import React from 'react'
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Box, IconButton } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
const LanguageTable = ({ reasons, onDelete, onEdit, setSelectedRow, loading }) => {
    const columns = [
      {
        field: '#',
        headerName: 'S.no',
        cellClassName: 'name-column--cell--capitalize',
        flex: 0.5,
        valueGetter: (params) => {
          const index = reasons?.indexOf(params?.row);
          return index + 1 < 10 ? `0${index + 1}` : index + 1;
        }
      },
      { field: 'language', headerName: 'Language Name', flex: 1 },
      {
        field: 'actions',
        headerName: 'Actions',
        width: 150,
        renderCell: (params) => (
          <>
            <IconButton
              onClick={() => {
                setSelectedRow(params?.row);
                onEdit(params.row.id);
              }}
            >
              <Edit />
            </IconButton>
            <IconButton onClick={() => onDelete(params.row._id)}>
              <Delete />
            </IconButton>
          </>
        )
      }
    ];
  
    return (
      <Box sx={{ height: 'auto', width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: 1 }}>
        <DataGrid
          rows={reasons}
          columns={columns}
          getRowId={(row) => row._id}
          slots={{ toolbar: GridToolbar }}
          slotProps={{ toolbar: { showQuickFilter: true } }}
          paginationMode="client"
          loading={loading}
          style={{
            minWidth: '800px'
          }}
          sx={{
            '& .MuiDataGrid-cell:last-child': {
              overflow: 'unset !important'
            }
          }}
        />
      </Box>
    );
  };
  

export default LanguageTable