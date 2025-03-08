import React, { useState } from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import {
  Box,
  Modal,
  Typography,
  Switch,
  Card,
  CardMedia,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import VerificationFormDialog from './VerificationFormDialog';

const AadharVerificationRequest = () => {
  const [rows, setRows] = useState([
    {
      id: 1,
      sno: '01',
      mobile: '9876543210',
      frontImage: 'https://api.sharkpocketinfra.in/public/uploads/banner/banner-1737961452130.jpg',
      backImage: 'https://api.sharkpocketinfra.in/public/uploads/banner/banner-1737961452130.jpg',
      verified: false
    },
    {
      id: 2,
      sno: '02',
      mobile: '9123456789',
      frontImage: 'https://api.sharkpocketinfra.in/public/uploads/banner/banner-1737961452130.jpg',
      backImage: 'https://api.sharkpocketinfra.in/public/uploads/banner/banner-1737961452130.jpg',
      verified: true
    }
  ]);

  const [selectedImage, setSelectedImage] = useState(null);
  const [confirmationModalOpen, setConfirmationModalOpen] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [newVerifiedStatus, setNewVerifiedStatus] = useState(null);

  const handleVerificationChange = (id, newVerifiedStatus) => {
    setSelectedRowId(id);
    setNewVerifiedStatus(newVerifiedStatus);
    setConfirmationModalOpen(true);
  };

  const handleConfirm = () => {
    setRows((prevRows) => prevRows.map((row) => (row.id === selectedRowId ? { ...row, verified: newVerifiedStatus } : row)));
    setConfirmationModalOpen(false);
  };

  const handleCancel = () => {
    setConfirmationModalOpen(false);
  };

  const columns = [
    { field: 'sno', headerName: 'S.No', flex: 0.5 },
    { field: 'mobile', headerName: 'Mobile Number', flex: 1 },
    {
      field: 'frontImage',
      headerName: 'Front Image',
      flex: 1,
      renderCell: (params) => (
        <Card
          sx={{
            width: 60,
            height: 60,
            cursor: 'pointer',
            borderRadius: '8px',
            overflow: 'hidden',
            transition: '0.3s',
            '&:hover': { transform: 'scale(1.1)', boxShadow: 3 }
          }}
          onClick={() => setSelectedImage(params.value)}
        >
          <CardMedia component="img" image={params.value} alt="Front" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </Card>
      )
    },
    {
      field: 'backImage',
      headerName: 'Back Image',
      flex: 1,
      renderCell: (params) => (
        <Card
          sx={{
            width: 60,
            height: 60,
            cursor: 'pointer',
            borderRadius: '8px',
            overflow: 'hidden',
            transition: '0.3s',
            '&:hover': { transform: 'scale(1.1)', boxShadow: 3 }
          }}
          onClick={() => setSelectedImage(params.value)}
        >
          <CardMedia component="img" image={params.value} alt="Back" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </Card>
      )
    },
    {
      field: 'verified',
      headerName: 'Verification Status',
      flex: 1.5,
      renderCell: (params) => (
        <Switch checked={params.value} onChange={(event) => handleVerificationChange(params.id, event.target.checked)} color="primary" />
      )
    }
  ];

  return (
    <>
      <Typography variant="h5" mb={2} sx={{ fontWeight: 'bold', color: '#333' }}>
        Aadhar Verification Requests
      </Typography>

      <Box sx={{ height: 'auto', width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: 1 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(row) => row.id}
          slots={{ toolbar: GridToolbar }}
          slotProps={{ toolbar: { showQuickFilter: true } }}
          paginationMode="client"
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

      <Modal open={!!selectedImage} onClose={() => setSelectedImage(null)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'white',
            p: 2,
            boxShadow: 24,
            borderRadius: 2,
            outline: 'none'
          }}
        >
          <Button sx={{ position: 'absolute', top: 8, right: 8, color: 'gray' }} onClick={() => setSelectedImage(null)}>
            <CloseIcon />
          </Button>
          <Card>
            <CardMedia component="img" image={selectedImage || ''} alt="Expanded View" sx={{ maxWidth: '100%', maxHeight: '90vh' }} />
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                Aadhar Image
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Modal>
{/* 
      <Dialog open={confirmationModalOpen} onClose={handleCancel}>
        <DialogTitle>Confirm Verification Status Change</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to change the verification status?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel} color="primary">
            Cancel
          </Button>
          <Button onClick={handleConfirm} color="primary" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </Dialog> */}

      <VerificationFormDialog open={confirmationModalOpen} onClose={handleCancel}  />
    </>
  );
};

export default AadharVerificationRequest;
