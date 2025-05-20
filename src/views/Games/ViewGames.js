import * as React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { Container, Box, Card, Grid, Button, IconButton, Typography, Avatar } from '@mui/material';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import TableStyle from '../../ui-component/TableStyle';
import { encryptionPostApi, getApi } from 'service/api';
import Tickets from './Tickets';
import PurcahseHistory from './PurchaseHistory';
import PlayedHistory from './PlayedHistory';
import LeaderBoard from './LeaderBoard';
import { postApi } from 'service/api';
import { Stack } from '@mui/system';
import { encryptData } from 'utils/encryptData';
import GameInfoController from './GameInfoController';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

const ViewGame = () => {
  const { state } = useLocation();
  const { _id } = useParams();
  const [activeTab, setActiveTab] = useState('');
  const [gameData, setGameData] = useState([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [actionType, setActionType] = useState('');
  const navigate = useNavigate();

  const getGameById = async (_id) => {
    const response = await getApi(`game/byId/${_id}`, { id: localStorage.getItem('id') });
    console.log('response', response);
    if (response && response.status === 200) {
      setGameData(response?.data?.data);
    }
  };

  const endGame = async () => {
    const key = 'sharkpocketdevelopedbysamyoindoreteam';
    const encryptedData = encryptData(key, _id);
    const response = await encryptionPostApi(`game/endGame`, { encryptedData });
    console.log('response', response);
    getGameById(_id);
  };

  const abandonedGame = async () => {
    const key = 'sharkpocketdevelopedbysamyoindoreteam';
    const encryptedData = encryptData(key, _id);
    const response = await encryptionPostApi(`game/abandonedGame`, { encryptedData });
    getGameById(_id);
  };
  useEffect(() => {
    getGameById(_id);
  }, []);

  useEffect(() => {
    setActiveTab(state);
  }, [state]);
  const handleChange = (event, newValue) => {
    event.preventDefault();
    setActiveTab(newValue);
  };
  const handleBack = () => {
    navigate(-1);
  };
  return (
    <>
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
            Games
          </Typography>
        </Stack>
        <Box sx={{ width: '100%', typography: 'body1' }}>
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
                alt={gameData.title}
                sx={{ width: 50, height: 50 }}
              />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '18px' }}>
                  {gameData?.title ? gameData?.title?.toUpperCase() : "-"}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{
                  color: gameData.status === 3 ? '#2E7D32' : gameData.status === 1 ? '#E65100' : gameData.status ? "#C62828" : "#C62828"
                }}>
                  {gameData.status === 3 ? 'Launched' : gameData.status === 1 ? 'Draft' : gameData.status ? "Expired" : "Abondened"}
                </Typography>
                <Typography variant="body2" color="text.primary" sx={{

                }}>
                  {gameData.description}
                </Typography>
              </Box>
            </Stack>
          </Card>
          <TabContext value={activeTab}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <TabList onChange={handleChange} aria-label="lab API tabs example">
                <Tab label="Game Details" value="1" />
                <Tab label="Tickets" value="2" />
                <Tab label="Game Info" value="6" />
                <Tab label="Purchase History" value="3" />
                <Tab label="Played History" value="4" />
                <Tab label="Leader Board" value="5" />
              </TabList>
            </Box>
            {/* <TabPanel value="1">
              <TableStyle>
                <Box width="100%">
                  <Card style={{ height: '600px', paddingTop: '15px' }}>
                    <Grid container spacing={1} style={{ marginLeft: '20px' }}>
                      <Grid item xs={4}>
                        <h2>Game Details</h2>
                      </Grid>
                      <Grid item xs={8} sx={{ display: 'flex' }}>
                        <Button
                          variant="contained"
                          onClick={() => {
                            setActionType('end');
                            setConfirmOpen(true);
                          }}
                          disabled={gameData.status !== 3}
                          color="secondary"
                        >
                          End Game & Distribute Price
                        </Button>
                        <Button
                          variant="contained"
                          onClick={() => {
                            setActionType('discard');
                            setConfirmOpen(true);
                          }}
                          color="error"
                          disabled={gameData.status !== 3}
                          sx={{ marginLeft: 2 }}

                        >
                          Discard Game & Refund
                        </Button>
                      </Grid>
                      <Grid item xs={4}>
                        <h4>Title</h4>
                        <p>{gameData?.title ? gameData?.title : '-'}</p>
                      </Grid>
                      <Grid item xs={4}>
                        <h4>Description</h4>
                        <p>{gameData?.description ? gameData?.description : '-'}</p>
                      </Grid>
                      <Grid item xs={4}>
                        <h4>Wining Cost</h4>
                        <p>{gameData?.winning_cost ? gameData?.winning_cost : ''}</p>
                      </Grid>
                      <Grid item xs={4}>
                        <h4>Start Date </h4>
                        <p>{gameData.start_date}</p>
                      </Grid>
                      <Grid item xs={4}>
                        <h4>End Date</h4>
                        <p>{gameData?.end_date ? gameData?.end_date : '-'}</p>
                      </Grid>

                      <Grid item xs={4}>
                        <h4>Banner</h4>
                        <img height={'75%'} width={'75%'} src={gameData?.imageUrl} alt="No Img" />
                      </Grid>
                    </Grid>
                  </Card>
                </Box>
              </TableStyle>
            </TabPanel> */}
            <TabPanel value="1">
              <TableStyle>
                <Box width="100%">
                  {/* Header with Buttons */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',mb:'2px' }}>
                    <h2>Game Details</h2>
                    <Box>
                      <Button
                        variant="contained"
                        onClick={() => {
                          setActionType('end');
                          setConfirmOpen(true);
                        }}
                        disabled={gameData.status !== 3}
                        color="secondary"
                        sx={{ mr: 2 }}
                      >
                        End Game & Distribute Prize
                      </Button>
                      <Button
                        variant="contained"
                        onClick={() => {
                          setActionType('discard');
                          setConfirmOpen(true);
                        }}
                        color="error"
                        disabled={gameData.status !== 3}
                      >
                        Discard Game & Refund
                      </Button>
                    </Box>
                  </Box>

                  {/* Two Cards Layout */}
                  <Grid container spacing={1}>
                    {/* Basic Information Card */}
                    <Grid item xs={12} md={6}>
                      <Card 
                      elevation={3}
                      sx={{ padding: '20px', height: '100%' }}>
                        <h3>Basic Information</h3>
                        <Grid container spacing={2}>
                          <Grid item xs={12}>
                            <h4>Title</h4>
                            <p>{gameData?.title || '-'}</p>
                          </Grid>
                          <Grid item xs={12}>
                            <h4>Description</h4>
                            <p>{gameData?.description || '-'}</p>
                          </Grid>
                          <Grid item xs={12}>
                            <h4>Banner</h4>
                            {gameData?.imageUrl ? (
                              <img
                                src={gameData?.imageUrl}
                                alt="Game Banner"
                                style={{ maxWidth: '100%', maxHeight: '200px', objectFit: 'contain' }}
                              />
                            ) : (
                              <p>No Image Available</p>
                            )}
                          </Grid>
                        </Grid>
                      </Card>
                    </Grid>

                    {/* Additional Details Card */}
                    <Grid item xs={12} md={6}>
                      <Card 
                      elevation={3}
                      sx={{ padding: '20px', height: '100%' }}>
                        <h3>Additional Details</h3>
                        <Grid container spacing={2}>
                          <Grid item xs={12}>
                            <h4>Winning Cost</h4>
                            <p>{gameData?.winning_cost || '-'}</p>
                          </Grid>
                          <Grid item xs={12}>
                            <h4>Start Date</h4>
                            <p>{gameData?.start_date || '-'}</p>
                          </Grid>
                          <Grid item xs={12}>
                            <h4>End Date</h4>
                            <p>{gameData?.end_date || '-'}</p>
                          </Grid>
                        </Grid>
                      </Card>
                    </Grid>
                  </Grid>
                </Box>
              </TableStyle>
            </TabPanel>
            <TabPanel value="2">
              <Container>
                <Tickets />
              </Container>
            </TabPanel>
            <TabPanel value="3">
              <Container>
                <PurcahseHistory gameStatus={gameData.status} />
              </Container>
            </TabPanel>
            <TabPanel value="4">
              <Container>
                <PlayedHistory />
              </Container>
            </TabPanel>
            <TabPanel value="5">
              <Container>
                <LeaderBoard gameStatus={gameData.status} />
              </Container>
            </TabPanel>
            <TabPanel value="6">
              <Container>
                <GameInfoController _id={_id} />
              </Container>
            </TabPanel>
          </TabContext>
        </Box>
      </Container>

      <>
        <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
          <DialogTitle fontSize={18} fontWeight="600" justifyContent="center" alignItems="center" display="flex">
            {actionType === 'end' ? 'Confirm End Game' : 'Confirm Discard Game'}
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to{' '}
              {actionType === 'end' ? 'end this game and distribute prizes' : 'discard this game and refund players'}?
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
            <Button onClick={() => setConfirmOpen(false)} variant="contained" color="error">
              Cancel
            </Button>
            <Button
              onClick={() => {
                setConfirmOpen(false);
                actionType === 'end' ? endGame() : abandonedGame();
              }}
              color="secondary"
              variant="contained"
            >
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
      </>
    </>
  );
};

export default ViewGame;
