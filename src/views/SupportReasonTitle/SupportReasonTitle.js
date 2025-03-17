import React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Box, Button, IconButton, Typography } from '@mui/material';

import ReasonDialogForm from 'views/VerificationFailReasons/ReasonDialogForm';
import { useState } from 'react';
import { useEffect } from 'react';
import { deleteApi, getApi } from 'service/api';
import { Delete, Edit } from '@mui/icons-material';

const SupportReasonTitle = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState({});
  const [dialogMode, setDialogMode] = useState('add');
  const [reasons, setReasons] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };
  const handleDelete = async (index) => {
    try {
      const res = await deleteApi(`supportTitle/delete/${index}`);
      console.log(res);
      getReasonData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleOpenDialog = (mode, index = null) => {
    setDialogMode(mode);
    setOpenDialog(true);
    if(mode=="add"){
      setSelectedRow({});
    }
  };

  const getReasonData = async () => {
    setLoading(true);
    try {
      const response = await getApi('supportTitle/list');
      if (response.status == 200) {
        setReasons(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getReasonData();
  }, []);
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
    { field: 'title', headerName: 'Title', width: 300, flex: 0.5 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <>
          <IconButton
            onClick={() => {
              setSelectedRow(params?.row);
              handleOpenDialog('edit');
            }}
          >
            <Edit />
          </IconButton>
          <IconButton onClick={() => handleDelete(params.row._id)}>
            <Delete />
          </IconButton>
        </>
      )
    }
  ];

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Typography variant="h3">Support Tittle List</Typography>
        <Button variant="contained" color="primary" onClick={() => handleOpenDialog('add')}>
          Add Support Title
        </Button>
      </div>
      <Box sx={{ height: 'auto', width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: 1 }}>
        <DataGrid
          rows={reasons}
          columns={columns}
          getRowId={(row) => row?._id}
          slots={{ toolbar: GridToolbar }}
          slotProps={{ toolbar: { showQuickFilter: true } }}
          paginationMode="client"
          // loading={loading}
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
      <ReasonDialogForm
        open={openDialog}
        handleClose={handleCloseDialog}
        defaultValues={selectedRow}
        mode={dialogMode}
        getReasonData={getReasonData}
        setSelectedRow={setSelectedRow}
        title="Support Title"
      />
    </>
  );
};

export default SupportReasonTitle;
