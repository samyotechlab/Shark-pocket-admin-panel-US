import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Box, Typography } from '@mui/material';
import { getApi } from 'service/api';
import { useEffect } from 'react';
import { useState } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useCallback } from 'react';
import { useNavigate } from 'react-router';

function BankVerificationRequest() {
  const navigate = useNavigate();
  const [bankData, setBankData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [rowCount, setRowCount] = useState(0);
  const [searchText, setSearchText] = useState(''); 
  const columns = [
    {
      field: '#',
      headerName: 'id',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.2,
      valueGetter: (params) => page * pageSize + bankData?.indexOf(params?.row) + 1
    },
    {
      field: 'row_data.name_at_bank',
      headerName: 'Name',
      width: 180,
      valueGetter: (params) => params.row?.row_data?.name_at_bank || 'N/A',
      flex: 1
    },
    { field: 'account_no', headerName: 'Account Number', width: 150, flex: 1 },
    { field: 'ifsc_code', headerName: 'IFSC Code', width: 180, flex: 1 },
    { field: 'status', headerName: 'Status', width: 150, flex: 1 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => {
        const data = {
          id: params.row?._id,
          name: params.row?.row_data?.name_at_bank || 'N/A',
          bank_account_number: params.row?.account_no || 'N/A',
          ifsc_code: params.row?.ifsc_code || 'N/A',
          user_id: params.row?.user_id || 'N/A'
        };

        return (
          <IconButton color="primary" onClick={() => navigate(`viewRequest/`, { state: data })}>
            <VisibilityIcon />
          </IconButton>
        );
      }
    }
  ];

  const getBankById = useCallback(async () => {
    setLoader(true);
    try {
      const response = await getApi(`documents/bankList?page=${page + 1}&limit=${pageSize}&search=${searchText}`);
      if (response && response.status === 200) {
        setBankData(response?.data?.data);
        setRowCount(response?.data?.totalRecords);
      }
    } catch (error) {
      console.log('error', error);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchText]);

  useEffect(() => {
    getBankById();
  }, [getBankById]);

  const handleSearchChange = (value) => {
    setSearchText(value);
    setPage(0);
  };
    const handleBack = () => {
    navigate(-1);
  };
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
          Bank Verification request
        </Typography>
      </Box>
      <Box sx={{ height: 'auto', width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: 1 }}>
        <DataGrid
          rows={bankData}
          columns={columns}
          getRowId={(row) => row._id}
          slots={{ toolbar: GridToolbar }}
          loading={loader}
          slotProps={{
            toolbar: {
              showQuickFilter: true,
              quickFilterProps: {
                debounceMs: 500,
                value: searchText,
                onChange: (event) => handleSearchChange(event.target.value)
              }
            },
            pagination: {
              labelRowsPerPage: `Rows per page:${pageSize}`,
              rowsPerPageOptions: [10, 20, 50],
              page: page,
              rowsPerPage: pageSize,
              count: rowCount,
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
    </>
  );
}

export default BankVerificationRequest;
