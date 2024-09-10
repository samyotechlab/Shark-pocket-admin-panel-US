import React, { useEffect, useState } from 'react';
import { Stack, Container, Typography, Box, Card, Grid, TextField, FormLabel, Button, CircularProgress } from '@mui/material';
import axios from 'axios';
import { getApi, postApi } from 'service/api';

const SuperNumber = () => {
  const [formData, setFormData] = useState({});
  const [isEditable, setIsEditable] = useState(false);
  const [alert, setAlert] = useState({ message: '', severity: '' });
  const [loader, setLoader] = useState(false);

  const handleChange = (e, index) => {
    const updatedNumbers = [...formData.supernumber.split(',')];
    updatedNumbers[index] = e.target.value;
    setFormData({ ...formData, supernumber: updatedNumbers.join(',') });
  };

  const handlePointsChange = (e) => {
    setFormData({ ...formData, points: e.target.value });
  };
  const handleSubmit = async (e) => {
    const id = formData._id;
    e.preventDefault();
    try {
      const response = await postApi(`superNumber/${id}`, formData, {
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

  const fetchData = async () => {
    try {
      setLoader(true);
      const response = await getApi(`api/getGameRules/list`);
      setFormData(response?.data?.superNumber);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoader(false);
    }
  };
  const handleEdit = (e) => {
    e.preventDefault();
    setIsEditable(true);
  };
  useEffect(() => {
    fetchData();
  }, []);

  const numbersArray = formData.supernumber ? formData.supernumber.split(',') : [];
  return (
    <Container>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Super Number</Typography>
      </Stack>
      {loader ? (
        <Box display="flex" justifyContent="center">
          <CircularProgress />
        </Box>
      ) : (
        <form onSubmit={handleSubmit}>
          <Box width="100%">
            <Card style={{ padding: '20px' }}>
              <Grid container spacing={2} alignItems={'center'} justifyContent={'center'}>
                {numbersArray.map((number, index) => (
                  <Grid item xs={12} sm={2} key={index}>
                    <TextField variant="outlined" fullWidth value={number} />
                  </Grid>
                ))}
              </Grid>
            </Card>
          </Box>
          <Box display="flex" alignItems="center" justifyContent={'center'} gap={2} mt={3}>
            <FormLabel>Points:</FormLabel>
            <TextField
              variant="outlined"
              type="number"
              size="small"
              name="points"
              value={formData.points}
              sx={{ width: '100px' }}
              disabled={!isEditable}
              onChange={handlePointsChange}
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
        </form>
      )}
    </Container>
  );
};

export default SuperNumber;
