import { Stack, Button, Container, Typography, Box, Card, IconButton, Grid, colors, TextField, FormLabel, Alert } from '@mui/material';
import { useEffect, useState } from 'react';
import axios from 'axios';
const baseUrl = 'http://localhost:3001/';
const BonusPoint = () => {
  const [formData, setFormData] = useState({});
  const [isEditable, setIsEditable] = useState(false);
  const [alert, setAlert] = useState({ message: '', severity: '' });
  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(`${baseUrl}api/getGameRules/list`);
      setFormData(response?.data?.bonusPoint || {});
    } catch (error) {
      console.error('Error fetching data:', error);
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
      const response = await axios.put(`${baseUrl}bonusPoint/${id}`, formData, {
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
      console.error('Error submitting data:', error);
      setAlert({ message: 'Error submitting data', severity: 'error' });
    }
  };
  console.log(formData._id);

  return (
    <Container>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Bonus Point</Typography>
      </Stack>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Negative Scoring for Even Number Selected will be as Below :-</Typography>
      </Stack>
      <Box width="100%">
        <Card style={{ padding: '20px' }}>
          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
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
              <Box display="flex" alignItems="center" gap={8}>
                <Button variant="contained" color="primary" type="submit" size="small" sx={{ width: '100px' }} disabled={!isEditable}>
                  OK
                </Button>
                <Button variant="contained" color="error" size="small" sx={{ width: '100px' }} onClick={handleEdit}>
                  Edit
                </Button>
              </Box>
            </Stack>
          </form>
        </Card>
      </Box>
    </Container>
  );
};
export default BonusPoint;
