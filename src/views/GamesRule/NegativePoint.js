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
import { useEffect, useState } from 'react';
import { getApi, postApi } from 'service/api';

const NegativePoint = () => {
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
      setFormData(response?.data?.negativePoint || {});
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
      const response = await postApi(`negativePoint/${id}`, formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        fetchData();
        setAlert({ message: 'Data submitted successfully!', severity: 'success' });
      } else {
        setAlert({ message: 'Failed to submit data', severity: 'error' });
      }
    } catch (error) {
      console.error('Error submitting data:', error);
      setAlert({ message: 'Error submitting data', severity: 'error' });
    }
  };

  return (
    <Container>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Negative Point</Typography>
      </Stack>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="center">
        <Typography variant="h4">Negative Scoring for Even Number Selected will be as Below :-</Typography>
      </Stack>
      <Box width="100%">
        <Card style={{ padding: '20px' }}>
          {loader ? (
            <Box display="flex" justifyContent="center">
              <CircularProgress />
            </Box>
          ) : (
            <form onSubmit={handleSubmit}>
              <Stack spacing={3} alignItems={'center'}>
                <Box display="flex" alignItems="center" gap={2}>
                  <FormLabel>Two Digit Negative Point</FormLabel>
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    name="negTwoDigit"
                    value={formData.negTwoDigit}
                    onChange={handleChange}
                    sx={{ width: '100px' }}
                    disabled={!isEditable}
                  />
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                  <FormLabel>Three Digit Negative Point</FormLabel>
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    name="negThreeDigit"
                    value={formData.negThreeDigit}
                    onChange={handleChange}
                    sx={{ width: '100px' }}
                    disabled={!isEditable}
                  />
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                  <FormLabel>Four Digit nnegative Point</FormLabel>
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    name="negFourDigit"
                    value={formData.negFourDigit}
                    onChange={handleChange}
                    sx={{ width: '100px' }}
                    disabled={!isEditable}
                  />
                </Box>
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
export default NegativePoint;
