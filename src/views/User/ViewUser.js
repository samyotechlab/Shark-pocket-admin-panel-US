/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
// @mui
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Grid,
  Button,
  Divider,
  Chip,
  Stack,
  Container,
  IconButton,
  Switch,
} from '@mui/material';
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
// import { display, flexbox, Stack } from '@mui/system';
import ConfirmationModal from './ConfirmationModal';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import profileimg from '../../assets/images/profileImage.jpg'
import { green } from '@mui/material/colors';

const ViewUser = () => {
  const { state } = useLocation();
  const { _id } = useParams();
  const [activeTab, setActiveTab] = useState('');
  const [userData, setUserData] = useState([]);
  const [selectedData, setSelectedData] = useState(null);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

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

  const handleBack = () => {
    navigate(-1); // Navigates back to the previous page
  };
  return (
    <>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} />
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
            Profile
          </Typography>
        </Stack>
        <Box sx={{ padding: 2, maxWidth: '1200px', margin: '0 auto' }}>
          <Card
            elevation={3}
            sx={{
              mb: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 2,
              borderRadius: '8px',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                src="https://via.placeholder.com/50" // Replace with actual avatar URL
                alt={userData.name}
                sx={{ width: 50, height: 50 }}
              />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '18px' }}>
                  {userData?.name ? userData?.name?.toUpperCase() : "-"}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{
                  color: userData.is_verified === 0 ? 'red' : 'green'
                }}>
                  {userData.is_verified === 0 ? 'Not Verified' : 'Verified'}
                </Typography>
                <Typography variant="body2" color="text.primary" sx={{

                }}>
                  {userData.mobile}
                </Typography>
              </Box>
            </Stack>
          </Card>

          <TabContext value={activeTab}>
            <Box sx={{ borderBottom: 1, borderColor: 'skyblue' }}>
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
                <Box
                  sx={{
                    display: 'flex',
                    gap: 2,
                    padding: 2,
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                  }}
                >
                  <Grid container spacing={2}>
                    {/* Left Section: About */}
                    <Grid item xs={12} md={4}>
                      <Card elevation={3} sx={{ borderRadius: '8px' }}>
                        <CardContent>
                          <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
                            About
                          </Typography>

                          <Grid container spacing={2}>
                            <Grid
                              item
                              xs={12}
                              sx={{
                                display: 'flex',
                                flexDirection: 'column',
                              }}
                            >
                              <Typography variant="body2"
                                color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                Avatar
                              </Typography>
                              <Avatar
                                src={userData?.imagUrl}
                                alt="User Avatar"
                                sx={{
                                  width: '40%',
                                  height: 'auto',
                                  maxWidth: '100px',
                                  maxHeight: '100px',
                                  borderRadius: '50%',
                                  objectFit: 'cover',
                                }}
                              />
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                Full Name:
                              </Typography>
                              <Typography variant="body1">{userData?.name}</Typography>
                            </Grid>


                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                DOB:
                              </Typography>
                              <Typography variant="body1">{userData.dob}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                Age:
                              </Typography>
                              <Typography variant="body1">{userData.age}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                GENDER:
                              </Typography>
                              <Typography variant="body1">{userData.gender}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                PHONE:
                              </Typography>
                              <Typography variant="body1">{userData?.mobile}</Typography>
                            </Grid>

                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>

                    {/* Right Section: GDPR */}
                    <Grid item xs={12} md={6}>
                      <Card elevation={3} sx={{ borderRadius: '8px' }}>
                        <CardContent>
                          <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
                            Other Information
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                User Name:
                              </Typography>
                              <Typography variant="body1">{userData?.userName}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                State:
                              </Typography>
                              <Typography variant="body1">{userData?.state}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                Aadhar Number:
                              </Typography>
                              <Typography variant="body1">{userData?.aadhaar}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                Aadhar Verification:
                              </Typography>
                              <Typography variant="body1"
                                sx={{
                                  color: userData?.is_aadhar_verified === 1 ? "green" : "red"
                                }}
                              >{userData?.is_aadhar_verified === 1 ? "Verified" : "Not Verify"}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                Pan Verification:
                              </Typography>
                              <Typography variant="body1"
                                sx={{
                                  color: userData?.is_pan_verified === 1 ? "green" : "red"
                                }}
                              >{userData?.is_pan_verified === 1 ? "Verified" : "Not Verify"}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body2" color="text.secondary"
                                sx={{
                                  color: 'black',
                                  fontWeight: '500'
                                }}
                              >
                                Bank Verification:
                              </Typography>
                              <Typography variant="body1"
                                sx={{
                                  color: userData?.is_account_verified === 1 ? "green" : "red"
                                }}
                              >{userData?.is_account_verified === 1 ? "Verified" : "Not Verify"}</Typography>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>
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
                <DepositeWallet userData={userData} />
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



{/* <Grid container spacing={1} style={{ marginLeft: '20px' }}>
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
                    </Grid> */}