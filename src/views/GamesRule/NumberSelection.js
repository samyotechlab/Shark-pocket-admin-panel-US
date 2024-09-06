import React, { useEffect, useState } from 'react';
import { Container, Stack, Typography, Box, Card, FormLabel, TextField, Button, CircularProgress } from '@mui/material';
import { toast } from 'react-toastify';
import { getApi, postApi } from 'service/api';

const NumberSelectionForm = () => {
  const [formData, setFormData] = useState({});
  const [isEditable, setIsEditable] = useState(false);
  const [alert, setAlert] = useState(null);
  const [loader, setLoader] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchData = async () => {
    try {
      setLoader(true);
      const response = await getApi(`api/getGameRules/list`);
      setFormData(response?.data?.oddSelection || {});
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoader(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    const id = formData._id;
    e.preventDefault();
    try {
      const response = await postApi(`numberSelection/${id}`, formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        fetchData();
        toast.success('Data Update Successfully');
      } else {
        toast.error('Failed to Update Data');
      }
    } catch (error) {
      console.error('Error submitting data:', error);
      setAlert({ message: 'Error submitting data', severity: 'error' });
    }
  };

  const handleEdit = (e) => {
    e.preventDefault();
    setIsEditable(true);
  };

  return (
    <Container>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Number Selection</Typography>
      </Stack>
      <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
        <Typography variant="h4">Each Odd Number Selected will be scored based on length of the Number</Typography>
      </Stack>
      <Box width="100%">
        <Card style={{ padding: '20px' }}>
          {loader ? (
            <Box display="flex" justifyContent="center">
              <CircularProgress />
            </Box>
          ) : (
            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                <Box display="flex" alignItems="center" gap={2}>
                  <FormLabel>One Digit Points</FormLabel>
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    name="oneDigit"
                    value={formData.oneDigit || ''}
                    onChange={handleChange}
                    sx={{ width: '100px' }}
                    disabled={!isEditable}
                    onInput={(e) => {
                      e.target.value = Math.max(0, parseInt(e.target.value)).toString().slice(0, 2);
                    }}
                  />
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                  <FormLabel>Two Digit Points</FormLabel>
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    name="twoDigit"
                    value={formData.twoDigit || ''}
                    onChange={handleChange}
                    sx={{ width: '100px' }}
                    disabled={!isEditable}
                    onInput={(e) => {
                      e.target.value = Math.max(0, parseInt(e.target.value)).toString().slice(0, 2);
                    }}
                  />
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                  <FormLabel>Three Digit Points</FormLabel>
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    name="threeDigit"
                    value={formData.threeDigit || ''}
                    onChange={handleChange}
                    sx={{ width: '100px' }}
                    disabled={!isEditable}
                    onInput={(e) => {
                      e.target.value = Math.max(0, parseInt(e.target.value)).toString().slice(0, 2);
                    }}
                  />
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                  <FormLabel>Four Digit Points</FormLabel>
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    name="fourDigit"
                    value={formData.fourDigit || ''}
                    onChange={handleChange}
                    sx={{ width: '100px' }}
                    disabled={!isEditable}
                    onInput={(e) => {
                      e.target.value = Math.max(0, parseInt(e.target.value)).toString().slice(0, 2);
                    }}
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
          )}
        </Card>
      </Box>
    </Container>
  );
};

export default NumberSelectionForm;
