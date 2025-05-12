import {
  Button,
  Card,
  Typography,
  Backdrop,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { encryptionPostApi, getByPostApi } from 'service/api';
import { useParams } from 'react-router-dom';
import { encryptData } from 'utils/encryptData';
import { useCallback } from 'react';

const PurcahseHistory = ({ gameStatus }) => {
  const [purchaseHistoryData, setPurchaseHistoryData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [rowCount, setRowCount] = useState(0);
  const [searchText, setSearchText] = useState('');

  const { _id } = useParams();

  const getAllPurchaseHistory = useCallback(async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('purchase_ticket/list', {
        game_id: _id,
        page: page + 1,
        limit: pageSize,
        search: searchText
      });

      if (response && response.status === 200) {
        setPurchaseHistoryData(response?.data?.data?.data);
        setRowCount(response?.data?.data?.total);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchText]);

  // useEffect(() => {
  //   getAllPurchaseHistory();
  // }, []);

  useEffect(() => {
    getAllPurchaseHistory();
  }, [getAllPurchaseHistory]);

  const refundMoney = async () => {
    setProcessing(true);
    try {
      const key = 'sharkpocketdevelopedbysamyoindoreteam';
      const encryptedData = encryptData(key, _id);
      console.log('encryptData=====>', encryptedData);
      const response = await encryptionPostApi(`amount/refund`, { encryptedData });
      console.log('response', response);
    } catch (err) {
      console.error('Refund error:', err);
    } finally {
      setProcessing(false);
      getAllPurchaseHistory();
    }
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.No',
      flex: 0.5,
      valueGetter: (params) => page * pageSize + purchaseHistoryData?.indexOf(params?.row) + 1
    },
    { field: 'user_name', headerName: 'User', flex: 1 },
    { field: 'ticket_title', headerName: 'Ticket', flex: 1 },
    { field: 'ticket_price', headerName: 'Price', flex: 1 },
    {
      field: 'isRefunded',
      headerName: 'Amount Refunded',
      flex: 1,
      renderCell: (params) => (
        <Typography color={params.row.isRefunded == 0 ? 'green' : 'red'}>
          {params.row.isRefunded == 0 ? 'Not Refunded' : 'Refunded'}
        </Typography>
      )
    },
    { field: 'created_at', headerName: 'Date', flex: 1 }
  ];

  return (
    <>
      {/* ✅ Fullscreen loader with message */}
      <Backdrop
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.drawer + 1,
          flexDirection: 'column'
        }}
        open={processing}
      >
        <Card
          sx={{
            backgroundColor: '#ffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 3
          }}
        >
          <CircularProgress color="inherit" />
          <Typography variant="h4" mt={2} textAlign="center" maxWidth="80%">
            Please don’t refresh or close this tab. We are processing your data. This might take a few moments.
          </Typography>
        </Card>
      </Backdrop>

      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Purchase History</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button variant="contained" color="secondary" onClick={() => setConfirmOpen(true)} disabled={gameStatus !== 5}>
            Start Refund
          </Button>
          <Button variant="contained" color="success" onClick={() => getAllPurchaseHistory()}>
            Refresh
          </Button>
        </Box>
      </Stack>

      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '800px', paddingTop: '15px' }}>
            <DataGrid
              rows={purchaseHistoryData ?? []}
              columns={columns}
              loading={loader}
              getRowId={(row) => row._id}
              slots={{ toolbar: GridToolbar }}
              slotProps={{
                toolbar: {
                  showQuickFilter: true,
                  quickFilterProps: {
                    debounceMs: 500,
                    value: searchText,
                    onChange: (event) => {
                      setPage(0);
                      setSearchText(event.target.value);
                    }
                  }
                },
                pagination: {
                  labelRowsPerPage: `Rows per page:${pageSize}`,
                  rowsPerPageOptions: [10, 20, 50, 100],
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
            />
          </Card>
        </Box>
      </TableStyle>

      {/* Confirm Dialog */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle fontSize={18} fontWeight="600" justifyContent="center" alignItems="center" display="flex">
          Refund Money
        </DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure you want to refund the money?</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
          <Button onClick={() => setConfirmOpen(false)} variant="contained" color="error">
            Cancel
          </Button>
          <Button
            onClick={() => {
              setConfirmOpen(false);
              refundMoney();
            }}
            color="secondary"
            variant="contained"
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PurcahseHistory;
