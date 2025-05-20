import { Button, Card, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';
import AddAmount from './AddAmount';
const DepositeWallet = ({ userData }) => {
  const [loader, setLoader] = useState(false);
  const [depositeWalletData, setDepositeWalletData] = useState([]);
  const [amount, setAmount] = useState('');
  const [openAdd, setOpenAdd] = useState(false);
  const { _id } = useParams();
  const [page, setPage] = useState(0); 
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
    const [searchText, setSearchText] = useState('');

  const getAllDepositeWallet = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('wallet/transactionList', { userId: localStorage.getItem('user_id'), user_id: _id });

      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log('response', response);
        setDepositeWalletData(response?.data?.data);
        setAmount(response?.data?.totalAmount);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getAllDepositeWallet();
  }, []);

  const columns = [
    {
      field: '#',
      headerName: 'S.No',
      cellClassName: 'name-column--cell--capitalize',

      flex: 0.2,
      valueGetter: (params) => {
        const index = depositeWalletData?.indexOf(params.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'transaction_id',
      headerName: 'Transaction Id',
      flex: 1
    },
    {
      field: 'transaction_note',
      headerName: 'Transaction Note',
      flex: 1
    },
    {
      field: 'transaction_amount',
      headerName: 'Amount',
      flex: 1
    },
    {
      field: 'type',
      headerName: 'Type',
      flex: 1,
      renderCell: (params) => (
        <>
          <Typography>{params.row.type === 0 ? 'Debit' : 'Credit'}</Typography>
        </>
      )
    },
    {
      field: 'created_at',
      headerName: 'Date',
      flex: 1
    }
  ];
  const handleOpenAdd = () => {
    setOpenAdd(true);
  };

  const handleCloseAdd = () => setOpenAdd(false);

  return (
    <>
      <AddAmount open={openAdd} handleClose={handleCloseAdd} id={_id} getDepositeWallet={getAllDepositeWallet} amount={amount} />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            paddingLeft: 2
          }}
        >
          <Typography variant="h4">Total Amount: {amount}</Typography>
        </Box>
        <Box
          sx={{
            marginRight: 2,
            paddingBottom:2
          }}
        >
          <Button
            variant="contained"
            startIcon={<Iconify icon="eva:plus-fill" />}
            onClick={handleOpenAdd}
          >
            Add Amount
          </Button>
        </Box>
      </Box>
      <TableStyle>
        <Box width="100%">
          <Card
            elevation={3}
            style={{ height: '750px', paddingTop: '15px' }}>
            <DataGrid
              rows={depositeWalletData ?? []}
              columns={columns}
              loading={loader}
              getRowId={(row) => row._id}
              paginationMode="server"
              rowCount={total}
              page={page}
              pageSize={pageSize}
              rowsPerPageOptions={[10, 20, 50, 100]}
              onPageChange={(newPage) => setPage(newPage)}
              onPageSizeChange={(newPageSize) => {
                setPageSize(newPageSize);
                setPage(0);
              }}
              slots={{ toolbar: GridToolbar }}
              slotProps={{
                toolbar: {
                  showQuickFilter: true,
                  quickFilterProps: {
                    debounceMs: 500,
                    value: searchText,
                    onChange: (event) => handleSearch(event.target.value),
                  },
                },
              }}
              autoHeight
              sx={{
                // Root container of the DataGrid
                '& .MuiDataGrid-root': {
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                },
                // Header styling
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: '#1976d2', // Blue header background
                  color: '#fff', // White text
                  fontWeight: 'bold',
                  borderBottom: '2px solid #1565c0',
                },
                // Header cell hover effect
                '& .MuiDataGrid-columnHeader:hover': {
                  backgroundColor: '#1565c0', // Darker blue on hover
                },
                // Row styling (alternating colors)
                '& .MuiDataGrid-row:nth-of-type(even)': {
                  backgroundColor: '#f5f5f5', // Light gray for even rows
                },
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: '#e3f2fd', // Light blue on row hover
                },
                // Cell styling
                '& .MuiDataGrid-cell': {
                  borderBottom: '1px solid #e0e0e0',
                  padding: '8px',
                  color: '#333',
                },
                // Selected cell focus outline
                '& .MuiDataGrid-cell:focus': {
                  outline: 'none',
                },
                // Toolbar styling
                '& .MuiDataGrid-toolbarContainer': {
                  backgroundColor: '#fafafa',
                  padding: '8px',
                  borderBottom: '1px solid #e0e0e0',
                },
                // Pagination footer
                '& .MuiDataGrid-footerContainer': {
                  backgroundColor: '#fafafa',
                  borderTop: '1px solid #e0e0e0',
                  padding: '8px',
                  '& .MuiTablePagination-root': {
                    color: '#333',
                  },
                },
                '& .MuiDataGrid-toolbarContainer .MuiTextField-root': {
                  backgroundColor: '#fff',
                  borderRadius: '4px',
                  '& .MuiInputBase-input': {
                    padding: '8px',
                    fontSize: '14px',
                  },
                },
              }}
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default DepositeWallet;
