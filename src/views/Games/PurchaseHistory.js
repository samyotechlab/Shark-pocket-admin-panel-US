import { Button, Card, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';
import { useParams } from 'react-router-dom';

const PurcahseHistory = () => {
  const [purchaseHistoryData, setPurchaseHistoryData] = useState([]);
  const [loader, setLoader] = useState(false);
  const { _id } = useParams();

  const getAllPurchaseHistory = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('purchase_ticket/list', { userId: localStorage.getItem('user_id'), game_id: _id });
      if (response && response.status === 200) {
        setPurchaseHistoryData(response?.data?.data);
      }
      setLoader(false);
    } catch (err) {
      console.log('errror', err);
    }
  };

  useEffect(() => {
    getAllPurchaseHistory();
  }, []);
  const columns = [
    {
      field: '#',
      headerName: 'S.No',
      cellClassName: 'name-column--cell--capitalize',

      flex: 0.2,
      valueGetter: (params) => {
        const index = purchaseHistoryData?.indexOf(params.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'user_name',
      headerName: 'User',
      flex: 1
    },
    {
      field: 'ticket_title',
      headerName: 'Ticket',
      flex: 1
    },
    {
      field: 'ticket_price',
      headerName: 'Price',
      flex: 1
    },
    {
      field: 'created_at',
      headerName: 'Date',
      flex: 1
    }
  ];
  return (
    <>
      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Deposite Wallet</Typography>
      </Stack>
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
            <DataGrid
              rows={purchaseHistoryData ?? []}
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
export default PurcahseHistory;
