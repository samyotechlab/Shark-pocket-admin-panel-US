/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Container, Typography, Box, Button, Card } from '@mui/material';
import AddMeetings from 'views/Notification/Addmeetings';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import TableStyle from 'ui-component/TableStyle';
import Iconify from 'ui-component/iconify';
import { getByPostApi } from 'service/api';
import { Link } from 'react-router-dom';
import { useCallback } from 'react';

// ----------------------------------------------------------------------
function BroadCast() {
  const [openAdd, setOpenAdd] = useState(false);
  const [loader, setLoader] = useState(false);
  const [withdrawrequest, setWithDrawRequest] = useState([]);
  const [total, setTotal] = useState(null);
  const [openSendRequest, setSendRequest] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);
  const [searchText, setSearchText] = useState('');

  const getBroadCast = useCallback(async () => {
    setLoader(true);
    try {
      const payload = {
        user_id: localStorage.getItem('user_id'),
        page: page + 1,
        limit: pageSize,
        search: searchText
      };
      const response = await getByPostApi('notification/list/', payload);
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setWithDrawRequest(response?.data?.data);
        // console.log('response', response);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchText]);

  useEffect(() => {
    getBroadCast();
  }, [getBroadCast]);

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.5,
      valueGetter: (params) => page * pageSize + withdrawrequest.indexOf(params.row) + 1

    },
    {
      field: 'title',
      headerName: 'Title',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },

    {
      field: 'description',
      headerName: 'Description',
      flex: 1
    },
    {
      field: 'created_at',
      headerName: 'Date',
      flex: 1
    }
  ];
  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => setOpenAdd(false);
  const handleCloseSendRequest = () => setSendRequest(false);
  const handleSearchChange = (value) => {
    setSearchText(value);
    setPage(0);
  };
  return (
    <>
      <AddMeetings open={openAdd} handleClose={handleCloseAdd} getBroadCast={getBroadCast} />

      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">Notification</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}>
            <Button variant="contained" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpenAdd}>
              Add Notifications
            </Button>
            <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
              <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
                Dashboard
              </Link>
              /
              <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
                BroadCast
              </Link>
            </Stack>
          </Stack>
        </Stack>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '600px', paddingTop: '15px' }}>
              <DataGrid
                rows={withdrawrequest}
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
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
}

export default BroadCast;
