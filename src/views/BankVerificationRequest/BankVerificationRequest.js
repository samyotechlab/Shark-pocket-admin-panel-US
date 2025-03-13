import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { getApi } from 'service/api';
import { useEffect } from 'react';
import { useState } from 'react';
function BankVerificationRequest() {
  const navigate = useNavigate();
  const [bankData, setBankData] = useState([]);
  const [loader, setLoader] = useState(false);
  const columns = [
    {
      field: '#',
      headerName: 'id',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.2,

      valueGetter: (params) => {
        const index = bankData?.indexOf(params?.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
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

  const getBankById = async () => {
    setLoader(true);
    try {
      const response = await getApi(`documents/bankList`);
      if (response && response.status === 200) {
        setBankData(response?.data?.data);
      }
    } catch (error) {
      console.log('error', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getBankById();
  }, []);
  return (
    <>
      <Typography variant="h5" mb={2} sx={{ fontWeight: 'bold', color: '#333' }}>
        Bank Verification Requests
      </Typography>
      <Box sx={{ height: 'auto', width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: 1 }}>
        <DataGrid
          rows={bankData}
          columns={columns}
          getRowId={(row) => row._id}
          slots={{ toolbar: GridToolbar }}
          loading={loader}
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
    </>
  );
}

export default BankVerificationRequest;
