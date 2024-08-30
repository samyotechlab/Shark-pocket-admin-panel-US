import { useEffect, useState } from 'react';

// material-ui
import { Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';

// project imports

import PopularCard from './PopularCard';
import TotalUser from './TotalUser';
import TotalGame from './Totalgame';
import ActiveGame from './ActiveGame';
import DraftGame from './DraftGames';
// import TotalIncomeDarkCard from './TotalIncomeDarkCard';
//import TotalIncomeLightCard from './TotalIncomeLightCard';

import { gridSpacing } from 'store/constant';
import AppTrafficBySite from './TrafficBySiteCard';
import Iconify from '../../../ui-component/iconify';
import AppTasks from './AppTask';
import AppConversionRates from './AppConversionCard';
import AppCurrentVisits from './AppCurrentVisitCard';
import ViewUserData from './ViewUserData';
import { getByPostApi } from 'service/api';

// ==============================|| DEFAULT DASHBOARD ||============================== //

const Dashboard = () => {
  const theme = useTheme();
  const [isLoading, setLoading] = useState(true);
  const [total, setTotal] = useState(null);
  const [gameTotal, setTotalGame] = useState(null);
  const [game, setGame] = useState([]);

  const getAllUser = async () => {
    setLoading(true);
    try {
      const response = await getByPostApi('userList', { user_id: localStorage.getItem('user_id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAllGames = async () => {
    try {
      const response = await getByPostApi('game/list', { user_id: localStorage.getItem('user_id') });
      console.log('console', response);
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setGame(response?.data?.data);
        setTotalGame(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };
  const activeGames = game.filter((game) => game.status === 1);
  const draftGames = game.filter((game) => game.status === 3);

  // Get counts
  const totalActiveGames = activeGames.length;
  const totalDraftGames = draftGames.length;
  useEffect(() => {
    setLoading(true);
    getAllUser();
    getAllGames();
  }, []);

  return (
    <Grid container spacing={gridSpacing}>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <TotalUser isLoading={isLoading} data={total} />
          </Grid>
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <TotalGame isLoading={isLoading} data={gameTotal} />
          </Grid>
          <Grid item sm={6} xs={12} md={6} lg={3}>
            <ActiveGame isLoading={isLoading} data={totalActiveGames} />
          </Grid>

          <Grid item sm={6} xs={12} md={6} lg={3}>
            <DraftGame isLoading={isLoading} data={totalDraftGames} />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          <Grid item xs={12} md={12}>
            <ViewUserData />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Dashboard;
