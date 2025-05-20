/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Card, Box ,IconButton} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { getApi, getByPostApi, postApi } from 'service/api';
import CheckCircleIcon from '@mui/icons-material/Done';
import ErrorIcon from '@mui/icons-material/Clear';
import HourglassEmptyIcon from '@mui/icons-material/AccessTimeRounded';
import ApprovedRequest from './ApprovedRequest';
import ConfirmationModal from 'views/User/ConfirmationModal';
import { Link, useNavigate } from 'react-router-dom';
import { useCallback } from 'react';
import { Tabs, Tab } from '@mui/material';

// ----------------------------------------------------------------------

const WithDrawRequest = () => {
  const [loader, setLoader] = useState(false);
  const [withdrawrequest, setWithDrawRequest] = useState([]);
  const [total, setTotal] = useState(null);
  const [propsData, setPropsData] = useState({});
  const [openSendRequest, setSendRequest] = useState(false);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');
  const [requestData, setRequestData] = useState({});
  const [statusFilter, setStatusFilter] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);
  const [rowData, setRowData] = useState();
  const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

  const getWithDrawRequest = useCallback(async () => {
    setLoader(true);
    try {
      const payload = {
        id: localStorage.getItem('id'),
        page: page + 1,
        pageSize,
        search: searchQuery,
        status: Number(statusFilter)
      };
      if (statusFilter == 1) {
        delete payload.status;
      }

      const response = await getByPostApi('withdraw_request/list', payload);
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setWithDrawRequest(
          response?.data?.data?.map((request) => ({
            ...request,
            account_number: request.account_number || '',
            ifsc: request.ifsc || ''
          }))
        );
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchQuery, statusFilter]);

  useEffect(() => {
    getWithDrawRequest();
  }, [getWithDrawRequest]);

    const handleBack = () => {
    navigate(-1); // Navigates back to the previous page
  };

  const getWithdrawRequestById = async (data) => {
    try {
      setSendRequest(true);
      setRowData(data);
      const response = await getApi(`withdraw_request/byId/${data?._id}`);
      console.log('response=======>', response);
      if (response.data) {
        setPropsData(response?.data?.data);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  useEffect(() => {
    getWithDrawRequest();
  }, [openSendRequest]);

  const handleConfirm = async () => {
    const response = await postApi('withdraw_request/reject', requestData);
    if (response && response.status === 200) {
      setOpenConfirmation(false);
      getWithDrawRequest();
    }
  };

  const rejectRequest = (data) => {
    setOpenConfirmation(true);
    setMessage(`Do you really want to reject this withdraw request of ${data.user_name} ?`);
    setRequestData(data);
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell name-column--cell--capitalize',
      flex: 0.2,
      valueGetter: (params) => page * pageSize + withdrawrequest?.indexOf(params?.row) + 1
    },
    {
      field: 'user_name',
      headerName: 'Name',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize',
    },

    {
      field: 'amount',
      headerName: 'Reqested Amount',
      flex: 1,
      renderCell: (params) => {
        const value = Number(params?.value);
        return <span>{value?.toFixed(2) || 0}</span>;
      }
    },
    {
      field: 'paying_amount',
      headerName: 'Paying Amount',
      flex: 1,
      renderCell: (params) => {
        const value = Number(params?.value);
        return <span>{value?.toFixed(2) || 0}</span>;
      }
    },
    {
      field: 'created_at',
      headerName: 'Date',
      flex: 1
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params) => (
        <>
          <Typography>
            {params.value === 0 ? (
              <HourglassEmptyIcon style={{ color: 'gold', fontSize: 'large' }} />
            ) : params.value === 2 ? (
              <ErrorIcon style={{ color: 'red', fontSize: 'large' }} />
            ) : (
              <CheckCircleIcon style={{ color: 'green', fontSize: 'large' }} />
            )}
            &nbsp;
            {params.value === 0 ? 'Requested' : params.value === 2 ? 'Rejected' : 'Paid'}
          </Typography>
        </>
      )
    },

    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      renderCell: (params) => (
        <div>
          <Button
            onClick={() => {
              if (params.row.status === 0) {
                getWithdrawRequestById(params.row);
              }
            }}
            style={{ backgroundColor: params.row.status === 0 ? '#2196f3' : params.row.status === 2 ? 'red' : 'green', color: 'white' }}
          >
            {params?.row.status === 0 ? 'Approved' : params.row.status === 2 ? 'Rejected' : 'Paid'}
          </Button>
          &nbsp;
          <Button
            style={{ backgroundColor: params.row.status === 0 ? 'gold' : '', color: 'black' }}
            onClick={() => {
              rejectRequest(params.row);
            }}
          >
            {params?.row.status === 0 ? 'Reject' : ''}
          </Button>
        </div>
      )
    }
  ];

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setPage(0);
  };

  const handleCloseSendRequest = () => setSendRequest(false);

  // const filteredRequests = withdrawrequest
  //   ?.filter((request) => {
  //     if (statusFilter === '') return true;
  //     if (statusFilter === 'Pending' && request.status === 0) return true;
  //     if (statusFilter === 'Rejected' && request.status === 2) return true;
  //     if (statusFilter === 'Approved' && request.status === 5) return true;

  //     return false;
  //   })
  //   ?.map((request) => ({
  //     ...request,
  //     account_number: request.account_number || '',
  //     ifsc: request.ifsc || ''
  //   }));
  // console.log('filter', filteredRequests);
  return (
    <>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} />
      <ApprovedRequest
        open={openSendRequest}
        handleClose={handleCloseSendRequest}
        data={propsData}
        getWithDrawRequest={getWithDrawRequest}
        setSendRequest={setSendRequest}
        rowData={rowData}
      />
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="flex-start"
          spacing={1}
        >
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
            Withdraw Request
          </Typography>
        </Stack>

        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '750px', paddingTop: '15px' }}>
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                <Tabs value={statusFilter} onChange={(event, newValue) => setStatusFilter(newValue)} aria-label="withdraw status tabs">
                  <Tab label="All" value={1} />
                  <Tab label="Pending" value={0} />
                  <Tab label="Rejected" value={2} />
                  <Tab label="Approved" value={5} />
                </Tabs>
              </Box>

              <DataGrid
                rows={withdrawrequest || []}
                columns={columns}
                loading={loader}
                getRowId={(row) => row._id}
                paginationMode="server"
                slots={{ toolbar: GridToolbar }}
                slotProps={{
                  toolbar: {
                    showQuickFilter: true,
                    quickFilterProps: {
                      debounceMs: 500,
                      value: searchQuery,
                      onChange: (event) => handleSearchChange(event.target.value)
                    }
                  },
                  pagination: {
                    labelRowsPerPage: `Rows per page:${pageSize}`,
                    rowsPerPageOptions: [10, 20, 50],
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
                sx={{
                  '& .MuiDataGrid-root': {
                    border: 'none',
                    fontSize: '14px',
                    width: '100%',
                  },
                  '& .MuiDataGrid-footerContainer': {
                    // backgroundColor: 'red',
                    borderTop: '1px solid #e0e0e0',
                    // justifyContent:'center',
                    paddingBottom: '6%',
                    height: '15%',
                    '& .MuiTablePagination-root': {
                      color: '#333',
                    },
                  },
                }}
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default WithDrawRequest;
