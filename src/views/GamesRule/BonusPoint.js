import {
  Stack,
  Button,
  Container,
  Typography,
  Box,
  Card,
  IconButton,
  Grid,
  colors,
  TextField,
  FormLabel,
  Alert,
  CircularProgress
} from '@mui/material';
import { padding } from '@mui/system';
import { useEffect, useState } from 'react';
import { getApi, postApi } from 'service/api';

const BonusPoint = () => {
  const [formData, setFormData] = useState({});
  const [isEditable, setIsEditable] = useState(false);
  const [alert, setAlert] = useState({ message: '', severity: '' });
  const [loader, setLoader] = useState(false);
  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fetchData = async () => {
    try {
      setLoader(true);
      const response = await getApi(`api/getGameRules/list`);
      setFormData(response?.data?.bonusPoint || {});
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoader(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (e) => {
    e.preventDefault();
    setIsEditable(true);
  };

  const handleSubmit = async (e) => {
    const id = formData._id;
    e.preventDefault();
    try {
      const response = await postApi(`bonusPoint/${id}`, formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('response', response);
      if (response.status === 200) {
        fetchData();
        setAlert({ message: 'Data submitted successfully!', severity: 'success' });
      } else {
        setAlert({ message: 'Failed to submit data', severity: 'error' });
      }
    } catch (error) {
      setAlert({ message: 'Error submitting data', severity: 'error' });
    }
  };

  return (
    <Container>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Bonus Point</Typography>
      </Stack>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Extra Bonus Point will be Added Based on the How Many Odd Number or Super Number Selected :-</Typography>
      </Stack>
      <Box width="100%">
        <Card style={{ padding: '10px' }}>
          {loader ? (
            <Box display="flex" justifyContent="center">
              <CircularProgress />
            </Box>
          ) : (
            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                <Grid xs={6} item display={'flex'} alignItems={'center'} gap={5}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Odd number more than 10</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negTwoDigit"
                      value={formData.oddMoreThan10}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Odd number more than 30</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negThreeDigit"
                      value={formData.oddMoreThan30}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                </Grid>
                <Grid xs={6} item display={'flex'} alignItems={'center'} gap={5}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Odd number more than 70</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negFourDigit"
                      value={formData.oddMoreThan70}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Odd number more than 70</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negFourDigit"
                      value={formData.oddMoreThan100}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                </Grid>
                <Grid xs={6} item display={'flex'} alignItems={'center'} gap={5}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Super number more than 5</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negFourDigit"
                      value={formData.superMoreThan5}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Super number more than 10</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negFourDigit"
                      value={formData.superMoreThan10}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                </Grid>
                <Grid xs={6} item display={'flex'} alignItems={'center'} gap={5}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Super number more than 20</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negFourDigit"
                      value={formData.superMoreThan20}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <FormLabel>Prime Number Points</FormLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      size="small"
                      name="negFourDigit"
                      value={formData.primeNumberPoints}
                      onChange={handleChange}
                      sx={{ width: '100px' }}
                      disabled={!isEditable}
                    />
                  </Box>
                </Grid>
                <Grid xs={6} item display={'flex'} alignItems={'center'} gap={5} justifyContent={'center'} style={{ padding: '20px' }}>
                  <Button variant="contained" color="primary" type="submit" size="small" sx={{ width: '100px' }} disabled={!isEditable}>
                    OK
                  </Button>
                  <Button variant="contained" color="error" size="small" sx={{ width: '100px' }} onClick={handleEdit}>
                    Edit
                  </Button>
                </Grid>
              </Stack>
            </form>
          )}
        </Card>
      </Box>
    </Container>
  );
};
export default BonusPoint;
