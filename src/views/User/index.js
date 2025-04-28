import { useEffect, useState, useCallback } from 'react';
import { Stack, Button, Container, Typography, Box, Card, IconButton, Tooltip } from '@mui/material';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import TableStyle from '../../ui-component/TableStyle';
import { getByPostApi, postApi } from 'service/api';
import SendNotification from './SendNotification';
import DeleteIcon from '@mui/icons-material/Delete';
import ViewIcon from '@mui/icons-material/Visibility';
import { Link, useNavigate } from 'react-router-dom';
import ConfirmationModal from './ConfirmationModal';
import { NotificationAdd } from '@mui/icons-material';
import AddAmount from './AddAmount';

const User = () => {
  const [userData, setUserData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [openSendNotification, setSendNotification] = useState(false);
  const [propsData, setPropsData] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  const [message, setMessage] = useState('');
  const [page, setPage] = useState(0); // MUI uses 0-based index
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [openAdd, setOpenAdd] = useState(false);
  const [userId, setUserId] = useState('');
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  const getAllUser = useCallback(async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('userList', {
        Id: localStorage.getItem('id'),
        page: page + 1, // Convert to 1-based for API
        pageSize,
        search: searchText.trim()
      });
      if (response && response.status === 200) {
        setUserData(response?.data?.data || []);
        setTotal(response?.data?.totalRecords || 0);
      } else {
        setUserData([]);
        setTotal(0);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      setUserData([]);
      setTotal(0);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchText]);

  useEffect(() => {
    getAllUser();
  }, [getAllUser]);

  const handleViewUser = (data) => {
    navigate(`/dashboard/user/viewUser/${data._id}`, { state: '1' });
  };

  const handleOpenNotification = (data) => {
    setPropsData(data);
    setSendNotification(true);
  };

  const deleteUser = (data) => {
    setOpen(true);
    setSelectedData(data);
    setMessage(`Are you sure you want to delete this ${data.name} user?`);
  };

  const handleGenerateRayzorpayContact = async (data) => {
    const { name, mobile, _id } = data;
    const payload = { name, mobileNumber: mobile, user_id: _id };
    try {
      await postApi('user/generateRazorPayContactId', payload);
      getAllUser();
    } catch (error) {
      console.log('Create contact id error', error);
    }
  };

  const handleConfirm = async () => {
    const response = await postApi('userDelete', {
      user_id: localStorage.getItem('user_id'),
      _id: selectedData._id
    });
    if (response?.data) {
      getAllUser();
    }
    setOpen(false);
  };

  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => setOpenAdd(false);
  const handleCloseSendNotification = () => setSendNotification(false);

  const handleSearch = (value) => {
    setSearchText(value);
    setPage(0); // Reset to first page on new search
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      flex: 0.2,
      valueGetter: (params) => page * pageSize + userData.indexOf(params.row) + 1
    },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize',

      renderCell: (params) => <Typography onClick={() => handleViewUser(params?.row)}>{params?.row?.name}</Typography>
    },
    { field: 'mobile', headerName: 'Phone Number', flex: 1 },
    {
      field: 'wallet_balance',
      headerName: 'Wallet Balance',
      flex: 1,
      renderCell: (params) => (
        <Typography>
          {parseFloat(params?.row?.total_balance + params?.row?.total_earning + params?.row?.bonus_wallet).toFixed(2)}
        </Typography>
      )
    },
    {
      field: 'addAmount',
      headerName: 'Add Amount',
      flex: 1,
      renderCell: (params) => (
        <Button
          variant="contained"
          color="primary"
          size="small"
          onClick={() => {
            handleOpenAdd();
            setUserId(params?.row?._id);
          }}
        >
          Add Amount
        </Button>
      )
    },
    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      renderCell: (params) => (
        <div>
          <Tooltip title="Delete">
            <IconButton color="error" onClick={() => deleteUser(params?.row)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="View">
            <IconButton color="info" onClick={() => handleViewUser(params?.row)}>
              <ViewIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Send Notification">
            <IconButton color="primary" onClick={() => handleOpenNotification(params?.row)}>
              <NotificationAdd />
            </IconButton>
          </Tooltip>
        </div>
      )
    }
  ];

  return (
    <>
      <AddAmount open={openAdd} handleClose={handleCloseAdd} id={userId} getDepositeWallet={getAllUser} />
      <ConfirmationModal open={open} setOpen={setOpen} message={message} handleConfirm={handleConfirm} />
      <SendNotification
        open={openSendNotification}
        handleClose={handleCloseSendNotification}
        data={propsData}
        sendNotificationValue="true"
      />
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
          <Typography variant="h4">User</Typography>
          <Stack direction="row" alignItems="center">
            <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
              Dashboard
            </Link>
            /
            <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
              User
            </Link>
          </Stack>
        </Stack>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '700px', paddingTop: '15px' }}>
              <DataGrid
                rows={userData}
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
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default User;
