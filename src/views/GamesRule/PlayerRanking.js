import { Stack, Container, Typography, Box, Card, FormLabel, Switch, Button, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { getApi, postApi } from 'service/api';

const PlayerRanking = () => {
  const [switchStates, setSwitchStates] = useState({});
  const [loader, setLoader] = useState(true);

  const fetchData = async () => {
    try {
      setLoader(true);
      const response = await getApi(`api/getGameRules/list`);
      setSwitchStates(response?.data?.playerRanking || {});
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoader(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleSwitchChange = async (name) => {
    const id = switchStates._id;
    const newStatus = !switchStates[name] ? 1 : 0;

    try {
      const response = await postApi(`playerRanking/${id}`, {
        ruleName: name,
        status: newStatus
      });
      if (response.status === 200) {
        setSwitchStates((prevState) => ({
          ...prevState,
          [name]: !prevState[name]
        }));
      }
    } catch (error) {
      console.error('Error updating switch status:', error);
    }
  };

  return (
    <Container>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Player Ranking</Typography>
      </Stack>

      <Box width="100%">
        <Card style={{ padding: '20px' }}>
          {loader ? (
            <Box display="flex" justifyContent="center">
              <CircularProgress />
            </Box>
          ) : (
            <Stack spacing={3}>
              <Box display="flex" alignItems="center" gap={2}>
                <FormLabel>High Score (Desc)</FormLabel>
                <Switch
                  checked={switchStates.high_score_desc}
                  onChange={() => handleSwitchChange('high_score_desc')}
                  size="small"
                  color="secondary"
                />
                <Button variant="contained" color="primary" type="submit" size="small" sx={{ width: '100px' }}>
                  {switchStates.high_score_desc == 1 ? 'Active' : 'Deactve'}
                </Button>
              </Box>

              <Box display="flex" alignItems="center" gap={2}>
                <FormLabel>Total Score of Super Number (Desc)</FormLabel>
                <Switch
                  checked={switchStates.total_score_super_no_desc}
                  onChange={() => handleSwitchChange('total_score_super_no_desc')}
                  size="small"
                  color="secondary"
                />
                <Button variant="contained" color="primary" type="submit" size="small" sx={{ width: '100px' }}>
                  {switchStates.total_score_super_no_desc == 1 ? 'Active' : 'Deactve'}
                </Button>
              </Box>

              <Box display="flex" alignItems="center" gap={2}>
                <FormLabel>Total Super Number Selected (Desc)</FormLabel>
                <Switch
                  checked={switchStates.total__super_no_sel_desc}
                  onChange={() => handleSwitchChange('total__super_no_sel_desc')}
                  size="small"
                  color="secondary"
                />
                <Button variant="contained" color="primary" type="submit" size="small" sx={{ width: '100px' }}>
                  {switchStates.total__super_no_sel_desc == 1 ? 'Active' : 'Deactve'}
                </Button>
              </Box>

              <Box display="flex" alignItems="center" gap={2}>
                <FormLabel>Total Prime Number Selected (Desc)</FormLabel>
                <Switch
                  checked={switchStates.total__prime_no_sel_desc}
                  onChange={() => handleSwitchChange('total__prime_no_sel_desc')}
                  size="small"
                  color="secondary"
                />
                <Button variant="contained" color="primary" type="submit" size="small" sx={{ width: '100px' }}>
                  {switchStates.total__prime_no_sel_desc == 1 ? 'Active' : 'Deactve'}
                </Button>
              </Box>

              <Box display="flex" alignItems="center" gap={2}>
                <FormLabel>Total Even Number Selected (Asc)</FormLabel>
                <Switch
                  checked={switchStates.total__even_no_sel_desc}
                  onChange={() => handleSwitchChange('total__even_no_sel_desc')}
                  size="small"
                  color="secondary"
                />
                <Button variant="contained" color="primary" type="submit" size="small" sx={{ width: '100px' }}>
                  {switchStates.total__even_no_sel_desc == 1 ? 'Active' : 'Deactve'}
                </Button>
              </Box>
            </Stack>
          )}
        </Card>
      </Box>
    </Container>
  );
};

export default PlayerRanking;
