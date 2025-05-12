import * as React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { Container, Box, Card, Grid, Button } from '@mui/material';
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
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

const ViewGame = () => {
  const { state } = useLocation();
  const { _id } = useParams();
  const [activeTab, setActiveTab] = useState('');
  const [gameData, setGameData] = useState([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [actionType, setActionType] = useState('');

  const getGameById = async (_id) => {
    const response = await getApi(`game/byId/${_id}`, { id: localStorage.getItem('id') });
    console.log('response', response);
    if (response && response.status === 200) {
      setGameData(response?.data?.data);
    }
  };

  const endGame = async () => {
    const key = 'sharkpocketdevelopedbysamyoindoreteam';
    console.log('key=====>', key);
    const encryptedData = encryptData(key, _id);
    console.log('encryptData=====>', encryptedData);
    const response = await encryptionPostApi(`game/endGame`, { encryptedData });
    console.log('response', response);
    getGameById(_id);
  };

  const abandonedGame = async () => {
    const key = 'sharkpocketdevelopedbysamyoindoreteam';
    console.log('key=====>', key);
    const encryptedData = encryptData(key, _id);
    console.log('encryptData=====>', encryptedData);
    const response = await encryptionPostApi(`game/abandonedGame`, { encryptedData });
    console.log('response', response);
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
  return (
    <>
      <Container>
        <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
          <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
            Dashboard
          </Link>
          /
          <Link to="/dashboard/games" style={{ textDecoration: 'none', fontSize: 16 }}>
            Game
          </Link>
          /
          <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
            View Game
          </Link>
        </Stack>
        <Box sx={{ width: '100%', typography: 'body1' }}>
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
            <TabPanel value="1">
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
            </TabPanel>
            <TabPanel value="2">
              <Container>
                <Tickets />
              </Container>
            </TabPanel>
            <TabPanel value="3">
              <Container>
                <PurcahseHistory gameStatus={gameData.status}/>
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
