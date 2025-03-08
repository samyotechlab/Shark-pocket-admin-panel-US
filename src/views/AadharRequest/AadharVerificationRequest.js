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
import { getApi } from 'service/api';
import { useEffect } from 'react';

const AadharVerificationRequest = () => {
  const [aadharList,setAadharList] = useState([])
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [confirmationModalOpen, setConfirmationModalOpen] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [newVerifiedStatus, setNewVerifiedStatus] = useState(null);


  const getAadharList = async () => {
    setLoader(true);
    try {
      const response = await getApi('documents/aadharList', { id: localStorage.getItem('id') });
      console.log('response of aadhar List ',response)
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setAadharList(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };
  useEffect(() => {
    getAadharList();
  }, []);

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
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.5,
      valueGetter: (params) => {
        const index = aadharList?.indexOf(params?.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    { field: 'mobile', headerName: 'Mobile Number', flex: 1 },
    {
      field: 'aadhar_front_url',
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
      field: 'aadhar_back_url',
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
      status: 'status',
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
          rows={aadharList}
          columns={columns}
          getRowId={(row) => row._id}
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
