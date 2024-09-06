/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
// @mui
import { Container, Box, Card, Grid, IconButton, Switch, Typography } from '@mui/material';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import TableStyle from '../../ui-component/TableStyle';
import { getApi, postApi } from 'service/api';
import BankInfo from './BankInfo';
import DepositeWallet from './DepositeWallet';
import TicketPurchaseTicket from './TicketPurchaseTicket';
import GamePlayedHistory from './GamePlayedHistory';
import WinningWallet from './WinningWallet';
import Kyc from './Kyc';
import { display, flexbox, Stack } from '@mui/system';
import ConfirmationModal from './ConfirmationModal';

const ViewUser = () => {
  const { state } = useLocation();
  const { _id } = useParams();
  const [activeTab, setActiveTab] = useState('');
  const [userData, setUserData] = useState([]);
  const [selectedData, setSelectedData] = useState(null);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');

  const getUserById = async (_id) => {
    const response = await getApi(`userById/${_id}`, { user_id: localStorage.getItem('user_id') });
    if (response && response.status === 200) {
      setUserData(response?.data?.data);
    }
  };
  useEffect(() => {
    getUserById(_id);
    setActiveTab(state);
  }, [state]);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const statusUser = (data) => {
    setOpenConfirmation(true);
    setSelectedData(data);
    setMessage(`Do you really want a update a status of ${data.name}`);
  };

  const handleConfirm = async () => {
    const response = await postApi('user/isVerified', { user_id: localStorage.getItem('user_id'), _id: selectedData._id });
    console.log('response.data', response);
    if (response.data) {
      getUserById(selectedData._id);
    }
    setOpenConfirmation(false);
  };
  return (
    <>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} />
      <Container>
        <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
          <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
            Dashboard
          </Link>
          /
          <Link to="/dashboard/user" style={{ textDecoration: 'none', fontSize: 16 }}>
            User
          </Link>
          /
          <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
            View User
          </Link>
        </Stack>
        <Box sx={{ width: '100%', typography: 'body1' }}>
          <TabContext value={activeTab}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <TabList onChange={handleChange} aria-label="lab API tabs example">
                <Tab label="User Detail" value="1" />
                <Tab label="Bank Info." value="2" />
                <Tab label="Deposite Wallet" value="3" />
                <Tab label="Wining Wallet" value="4" />
                <Tab label="Ticket Purchase History" value="5" />
                <Tab label="Game Played History" value="6" />
                <Tab label="KYC" value="7" />
              </TabList>
            </Box>
            <TabPanel value="1">
              <TableStyle>
                <Box width="100%">
                  <Card style={{ height: '600px', paddingTop: '15px' }}>
                    <Grid container spacing={1} style={{ marginLeft: '20px' }}>
                      <Grid item xs={9}>
                        <h2>User</h2>
                      </Grid>
                      <Grid item xs={3} sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography>{userData.is_verified === 0 ? 'Not Verified' : 'Verified'}</Typography>
                        <IconButton color="error" onClick={() => statusUser(userData)}>
                          {userData.is_verified === 0 ? (
                            <Switch title="Deactive" checked={false} size="small" />
                          ) : (
                            <Switch title="Active" color="secondary" checked={true} size="small" />
                          )}
                        </IconButton>
                      </Grid>

                      <Grid item xs={3}>
                        <h4>Name</h4>
                        <p>{userData?.name ? userData?.name : '-'}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>Mobile</h4>
                        <p>{userData?.mobile ? userData?.mobile : '-'}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>Gender</h4>
                        <p>{userData?.gender == 0 ? 'male' : 'female'}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>Address </h4>
                        <p>{userData.address}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>Age</h4>
                        <p>{userData?.age ? userData?.age : '-'}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>State</h4>
                        <p>{userData.state}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>Aadhar Card</h4>
                        <p>{userData?.aadhar_no}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>Device ID</h4>
                        <p>{userData?.device_id}</p>
                      </Grid>
                      <Grid item xs={3}>
                        <h4>PAN Card</h4>
                        <p>{userData?.pancard_no}</p>
                      </Grid>
                      <Grid item xs={4}>
                        <h4>Avatar</h4>
                        <img height={'75%'} width={'75%'} src={userData?.avatar} alt="No Img" />
                      </Grid>
                    </Grid>
                  </Card>
                </Box>
              </TableStyle>
            </TabPanel>
            <TabPanel value="2">
              <Container>
                <BankInfo />
              </Container>
            </TabPanel>
            <TabPanel value="3">
              <Container>
                <DepositeWallet />
              </Container>
            </TabPanel>
            <TabPanel value="4">
              <Container>
                <WinningWallet />
              </Container>
            </TabPanel>
            <TabPanel value="5">
              <Container>
                <TicketPurchaseTicket />
              </Container>
            </TabPanel>
            <TabPanel value="6">
              <Container>
                <GamePlayedHistory />
              </Container>
            </TabPanel>
            <TabPanel value="7">
              <Container>
                <Kyc />
              </Container>
            </TabPanel>
          </TabContext>
        </Box>
      </Container>
    </>
  );
};

export default ViewUser;
