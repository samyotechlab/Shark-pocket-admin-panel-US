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

const ViewGame = () => {
  const { state } = useLocation();
  const { _id } = useParams();
  const [activeTab, setActiveTab] = useState('');
  const [gameData, setGameData] = useState([]);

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
    // getGameById(_id);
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
                      <Grid item xs={9}>
                        <h2>Game Details</h2>
                      </Grid>
                      <Grid item xs={3}>
                        <Button
                          variant="contained"
                          onClick={() => {
                            endGame();
                          }}
                          disabled={gameData.status !== 3}
                        >
                          End Game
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
                <PurcahseHistory />
              </Container>
            </TabPanel>
            <TabPanel value="4">
              <Container>
                <PlayedHistory />
              </Container>
            </TabPanel>
            <TabPanel value="5">
              <Container>
                <LeaderBoard />
              </Container>
            </TabPanel>
            <TabPanel value="6">
              <Container>
                <GameInfoController _id={_id}/>
              </Container>
            </TabPanel>
          </TabContext>
        </Box>
      </Container>
    </>
  );
};

export default ViewGame;
