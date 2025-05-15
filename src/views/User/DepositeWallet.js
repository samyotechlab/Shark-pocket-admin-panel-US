import { Button, Card, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';
import AddAmount from './AddAmount';
const DepositeWallet = ({userData}) => {
  const [loader, setLoader] = useState(false);
  const [depositeWalletData, setDepositeWalletData] = useState([]);
  const [amount, setAmount] = useState('');
  const [openAdd, setOpenAdd] = useState(false);
  const { _id } = useParams();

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
      <TableStyle>
        <Box width="100%">
          <Card
            elevation={3}
            style={{ height: '600px', paddingTop: '15px' }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box
                sx={{
                  paddingLeft:2
                }}
              >
                <Typography variant="h4">Total Amount: {amount}</Typography>
              </Box>
              <Box
                sx={{
                  marginRight:2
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
            <DataGrid
              rows={depositeWalletData ?? []}
              columns={columns}
              loading={loader}
              getRowId={(row) => row._id}
              slots={{ toolbar: GridToolbar }}
              slotProps={{ toolbar: { showQuickFilter: true } }}
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default DepositeWallet;
