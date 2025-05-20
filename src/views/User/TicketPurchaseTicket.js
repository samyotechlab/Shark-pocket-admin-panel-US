import { Card, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';

const TicketPurchaseTicket = () => {
  const [ticketPurchasedHistory, setTicketPurchasedHistory] = useState([]);
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const { _id } = useParams();

  const getAllTicketPurchasedHistory = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi(`purchase_ticket/by_user_id`, { userId: localStorage.getItem('user_id'), user_id: _id });
      if (response && response.status === 200) {
        setTicketPurchasedHistory(response?.data?.data);
      }
      setLoader(false);
    } catch (error) {
      console.log('Error', error);
    }
  };

  useEffect(() => {
    getAllTicketPurchasedHistory();
  }, []);
  const column = [
    {
      field: '#',
      headerName: '#',
      cellClassName: 'name-column--cell--capitalize',

      flex: 0.2,
      valueGetter: (params) => {
        const index = ticketPurchasedHistory?.indexOf(params.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'ticketTitle',
      headerName: 'Ticket Title',
      flex: 1
    },
    {
      field: 'ticket_price',
      headerName: 'Ticket price',
      flex: 1
    },
    {
      field: 'entries',
      headerName: 'Ticket Entries',
      flex: 1
    },
    {
      field: 'gameTitle',
      headerName: 'Game',
      flex: 1
    },
    {
      field: 'transaction_id',
      headerName: 'Transaction Id',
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
      {/* <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Ticket Purchased History</Typography>
        <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}></Stack>
      </Stack> */}
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
                    <Typography variant="h4">Ticket Purchased History</Typography>

            <DataGrid
              rows={ticketPurchasedHistory ?? []}
              columns={column}
              getRowId={(row) => row._id}
              slots={{ toolbar: GridToolbar }}
              slotProps={{ toolbar: { showQuickFilter: true } }}
              loading={loader}
              rowCount={total}
              sx={{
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
              }}
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default TicketPurchaseTicket;
