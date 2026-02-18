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
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import VerificationFormDialog from './VerificationFormDialog';
import { getApi, getByPostApi } from 'service/api';
import { useEffect } from 'react';
import { useCallback } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Navigate, useNavigate } from 'react-router';
import { Stack } from 'immutable';

const AadharVerificationRequest = () => {
  const [aadharList, setAadharList] = useState([]);
  const [aadharData, setAadharData] = useState({});
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [searchText, setSearchText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [confirmationModalOpen, setConfirmationModalOpen] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [newVerifiedStatus, setNewVerifiedStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getAadharList = useCallback(async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('documents/aadharList', {
        id: localStorage.getItem('id'),
        page: page + 1,
        pageSize,
        search: searchText.trim()
      });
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
  }, [page, pageSize, searchText]);
  useEffect(() => {
    getAadharList();
  }, [getAadharList]);

  const handleVerificationChange = (id, newVerifiedStatus, row) => {
    console.log('id', id);
    setSelectedRowId(id);
    setNewVerifiedStatus(newVerifiedStatus);
    setConfirmationModalOpen(true);
    setAadharData(row);
  };

  const handleConfirm = () => {
    setRows((prevRows) => prevRows.map((row) => (row.id === selectedRowId ? { ...row, verified: newVerifiedStatus } : row)));
    setConfirmationModalOpen(false);
  };

  const handleCancel = () => {
    setConfirmationModalOpen(false);
  };

  const handleSearch = (value) => {
    setSearchText(value);
    setPage(0);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.5,
      valueGetter: (params) => page * pageSize + aadharList.indexOf(params.row) + 1

    },
    { field: 'mobile', headerName: 'Mobile Number', flex: 1 },
    {
      field: 'aadhar_front_url',
      headerName: 'Front Image',
      flex: 1,
      renderCell: (params) => (
        <a href={params.value} target="_blank" rel="noreferrer">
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
          // onClick={() => setSelectedImage(params.value)}
          >
            <CardMedia component="img" image={params.value} alt="Front" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </Card>
        </a>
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
        // onClick={() => setSelectedImage(params.value)}
        >
          <a href={params.value} target="_blank" rel="noreferrer">
            <CardMedia component="img" image={params.value} alt="Back" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </a>
        </Card>
      )
    },
    {
      field: 'status',
      headerName: 'Verification Status',
      flex: 1.5,
      renderCell: (params) => (
        <Switch
          checked={params.value == 1}
          onChange={(event) => handleVerificationChange(params.id, event.target.checked, params.row)}
          color="primary"
          disabled={params.value == 1}
        />
      )
    }
  ];

  return (
    <>
<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
  <IconButton
    sx={{
      color: 'black',
      '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' },
    }}
    aria-label="back"
    onClick={handleBack}
  >
    <ArrowBackIcon />
  </IconButton>
  <Typography
    variant="h3"
    sx={{
      color: 'black',
      fontFamily: 'sans-serif',
    }}
  >
    Aadhar Verification request
  </Typography>
</Box>
      <Box sx={{ height: 'auto', width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: 1 }}>
        <DataGrid
          rows={aadharList}
          columns={columns}
          getRowId={(row) => row._id}
          paginationMode="server"
          slots={{ toolbar: GridToolbar }}
          slotProps={{
            toolbar: {
              showQuickFilter: true,
              quickFilterProps: {
                debounceMs: 500,
                value: searchText,
                onChange: (event) => handleSearch(event.target.value)
              }
            },
            pagination: {
              labelRowsPerPage: `Rows per page:${pageSize}`,
              rowsPerPageOptions: [10, 20, 50, 100],
              page: page,
              rowsPerPage: pageSize,
              count: total,
              onPageChange: (event, newPage) => {
                setPage(newPage);
              },
              onRowsPerPageChange: (event) => {
                const newPageSize = Number(event.target.value);
                setPageSize(newPageSize);
                setPage(0);
              }
            }
          }}
          loading={loader}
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

      <VerificationFormDialog open={confirmationModalOpen} onClose={handleCancel} aadharData={aadharData} getAadharList={getAadharList} />
    </>
  );
};

export default AadharVerificationRequest;
