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
import { useEffect } from 'react';
import { getApi, getByPostApi, postApi } from 'service/api';
import PanVerificationFormDialog from './PanVerificationFormDialog';
import { useCallback } from 'react';

const PanVerificationRequest = () => {
  const [panCardList, setPanCardList] = useState([]);
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const [page, setPage] = useState(0); // MUI uses 0-based index
  const [pageSize, setPageSize] = useState(10);
  const [searchText, setSearchText] = useState('');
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
    setPanCardList((prevRows) => prevRows.map((row) => (row._id === selectedRowId ? { ...row, status: newVerifiedStatus } : row)));
    setRows((prevRows) => prevRows.map((row) => (row.id === selectedRowId ? { ...row, verified: newVerifiedStatus } : row)));
    setConfirmationModalOpen(false);
  };

  const handleCancel = () => {
    setConfirmationModalOpen(false);
  };

  const getPanList = useCallback(async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('documents/panList', {
        id: localStorage.getItem('id'),
        page: page + 1, // Convert to 1-based for API
        pageSize,
        search: searchText.trim()
      });
      console.log('response of aadhar List ', response);
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setPanCardList(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchText]);
  useEffect(() => {
    getPanList();
  }, [getPanList]);

  const handleSearch = (value) => {
    setSearchText(value);
    setPage(0);
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.5,
      valueGetter: (params) => page * pageSize + panCardList.indexOf(params.row) + 1
    },
    { field: 'mobile', headerName: 'Mobile Number', flex: 1 },
    {
      field: 'pan_card',
      headerName: 'Pan Image',
      flex: 1,
      renderCell: (params) => (
        <a href={params.value} rel="noreferrer" target="_blank">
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
      field: 'status',
      headerName: 'Verification Status',
      flex: 1.5,
      renderCell: (params) => (
        <>
          <Switch
            checked={params.value === 1}
            onChange={(event) => handleVerificationChange(params?.row?.user_id, event.target.checked ? 1 : 0)}
            color="primary"
          />
        </>
      )
    }
  ];

  return (
    <>
      <Typography variant="h5" mb={2} sx={{ fontWeight: 'bold', color: '#333' }}>
        Pan Verification Requests
      </Typography>

      <Box sx={{ height: 'auto', width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: 1 }}>
        <DataGrid
          rows={panCardList}
          columns={columns}
          loading={loader}
          getRowId={(row) => row._id}
          slots={{ toolbar: GridToolbar }}
          paginationMode="server"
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
              rowsPerPageOptions: [10, 20, 50],
              page: page,
              rowsPerPage: pageSize,
              count: total,
              onPageChange: (event, newPage) => {
                console.log('Pagination page changed to:', newPage);
                setPage(newPage);
              },
              onRowsPerPageChange: (event) => {
                const newPageSize = Number(event.target.value);
                console.log('Pagination page size changed to:', newPageSize);
                setPageSize(newPageSize);
                setPage(0);
              }
            }
          }}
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
                Pan Image
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Modal>
      <PanVerificationFormDialog
        open={confirmationModalOpen}
        onClose={handleCancel}
        selectedRowId={selectedRowId}
        getPanList={getPanList}
      />
    </>
  );
};

export default PanVerificationRequest;
