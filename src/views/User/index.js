import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Box, Card, IconButton, Chip, Tooltip } from '@mui/material';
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
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [userId, setUserId] = useState('');
  const navigate = useNavigate();

  const getAllUser = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('userList', { Id: localStorage.getItem('id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setUserData(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getAllUser();
  }, [open, page, pageSize]);

  const handleViewUser = (data) => {
    navigate(`/dashboard/user/viewUser/${data._id}`, { state: '1' });
  };

  const handleOpenNotification = (data) => {
    setPropsData(data);
    setSendNotification(true);
  };

  const deleteUser = async (data) => {
    setOpen(true);
    setSelectedData(data);
    setMessage(`Are you sure you want to delete this ${data.name} user?`);
  };

  const handleGenerateRayzorpayContact = async (data) => {
    const { name, mobile, _id } = data;
    const payload = {
      name,
      mobileNumber: mobile,
      user_id: _id
    };
    console.log('data', payload);
    try {
      const response = await postApi('user/generateRazorPayContactId', payload);
      console.log('response', response);
      getAllUser();
    } catch (error) {
      console.log('Create contact id error', error);
    }
  };
  const handleConfirm = async () => {
    const response = await postApi('userDelete', { user_id: localStorage.getItem('user_id'), _id: selectedData._id });
    if (response.data) {
      getAllUser();
    }
    setOpen(false);
  };

  const handleOpenAdd = () => {
    setOpenAdd(true);
  };

  const handleCloseAdd = () => setOpenAdd(false);
  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.2,
      valueGetter: (params) => {
        const index = userData?.indexOf(params?.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize',
      renderCell: (params) => <Typography onClick={() => handleViewUser(params?.row)}>{params?.row?.name}</Typography>
    },
    {
      field: 'mobile',
      headerName: 'Phone Number',
      flex: 1
    },

    {
      field: 'wallet_balance',
      headerName: 'Wallet Balance',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <Typography>
          {parseFloat(params?.row?.total_balance + params?.row?.total_earning + params?.row?.bonus_wallet)?.toFixed(2)}
        </Typography>
      )
    },

    // {
    //   field: 'razorpay_contact_id',
    //   headerName: 'Razorpay Contact ID',
    //   flex: 1,
    //   cellClassName: 'name-column--cell--capitalize',
    //   renderCell: (params) => (
    //     <Chip
    //       label={params?.row?.razorpay_contact_id ? params?.row?.razorpay_contact_id : 'N/A'}
    //       variant="outlined"
    //       color={params?.row?.razorpay_contact_id ? 'primary' : 'error'}
    //       size="small"
    //       // onClick={() => handleViewUser(params?.row)}
    //     />
    //   )
    // },
    // {
    //   field: 'generateRazorpayContact',
    //   headerName: 'Generate Razorpay Contact',
    //   flex: 1,
    //   cellClassName: 'name-column--cell--capitalize',
    //   renderCell: (params) => (
    //     <Tooltip title={!params?.row?.is_aadhar_verified ? 'Aadhar Not verified' : 'Generate Razorpay Contact Id'} arrow>
    //       <>
    //         <Button
    //           variant="outlined"
    //           color="primary"
    //           size="small"
    //           onClick={() => handleGenerateRayzorpayContact(params?.row)}
    //           disabled={params?.row?.razorpay_contact_id || !params?.row?.is_aadhar_verified}
    //         >
    //           Generate Contact Id
    //         </Button>
    //       </>
    //     </Tooltip>
    //   )
    // },
    {
      field: 'addAmount',
      headerName: 'Add Amount',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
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
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <div>
          <IconButton title="Delete" color="error" onClick={() => deleteUser(params?.row)}>
            <DeleteIcon />
          </IconButton>
          <IconButton title="View" color="info" onClick={() => handleViewUser(params?.row)}>
            <ViewIcon />
          </IconButton>
          <IconButton title="Notification" color="primary" onClick={() => handleOpenNotification(params?.row)}>
            <NotificationAdd />
          </IconButton>
        </div>
      )
    }
  ];
  const handleCloseSendNotification = () => setSendNotification(false);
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
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">User</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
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
            <Card style={{ height: '600px', paddingTop: '15px' }}>
              <DataGrid
                rows={userData ?? []}
                columns={columns}
                loading={loader}
                getRowId={(row) => row._id}
                slots={{ toolbar: GridToolbar }}
                slotProps={{ toolbar: { showQuickFilter: true } }}
                onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
                onPageChange={(newPage) => setPage(newPage)}
                initialState={{
                  pagination: {
                    paginationModel: {
                      pageSize: pageSize
                    }
                  }
                }}
                pageSizeOptions={[pageSize]}
                rowCount={total}
                pageSize={pageSize}
                pagination
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default User;
