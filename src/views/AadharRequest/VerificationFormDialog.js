import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Grid, // Import Grid component
  Box,
  Typography
} from '@mui/material';
import { useState } from 'react';
import { useEffect } from 'react';
import { getApi } from 'service/api';

const VerificationFormDialog = ({ open, onClose, onSubmit }) => {
  const [states, setStates] = useState([]);
  const [loader, setLoader] = useState(false)
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      age: '',
      state: '',
      gender: '',
      dob: '',
      yob: '',
      mobile: '',
      aadhaar: ''
    }
  });


  const getStates = async () => {
    setLoader(true);
    try {
      const response = await getApi('state/list', { user_id: localStorage.getItem('user_id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const filteredData = response.data.data.filter(item => item.status === 1);
        setStates(filteredData);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getStates();
  }, []);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" bo>
      <Box textAlign="center">
        <DialogTitle>
          <Typography variant="h2">Aadhar Verification Form</Typography>
        </DialogTitle>
      </Box>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Controller
                name="name"
                control={control}
                rules={{ required: 'Name is required' }}
                render={({ field }) => (
                  <TextField {...field} label="Name" fullWidth margin="normal" error={!!errors.name} helperText={errors.name?.message} />
                )}
              />
            </Grid>
            <Grid item xs={6}>
              <Controller
                name="age"
                control={control}
                rules={{ required: 'Age is required', min: { value: 1, message: 'Age must be greater than 0' } }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Age"
                    type="number"
                    fullWidth
                    margin="normal"
                    error={!!errors.age}
                    helperText={errors.age?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={6}>
              <Controller
                name="state"
                control={control}
                rules={{ required: 'State is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="State"
                    select
                    fullWidth
                    margin="normal"
                    error={!!errors.state}
                    helperText={errors.state?.message}
                  >
                    {states.map((option) => (
                      <MenuItem key={option.name} value={option.name}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={6}>
              <Controller
                name="gender"
                control={control}
                rules={{ required: 'Gender is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Gender"
                    select
                    fullWidth
                    margin="normal"
                    error={!!errors.gender}
                    helperText={errors.gender?.message}
                  >
                    <MenuItem value="M">Male</MenuItem>
                    <MenuItem value="F">Female</MenuItem>
                    <MenuItem value="O">Other</MenuItem>
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={6}>
              <Controller
                name="dob"
                control={control}
                rules={{ required: 'Date of Birth is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Date of Birth"
                    type="date"
                    fullWidth
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.dob}
                    helperText={errors.dob?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={6}>
              <Controller
                name="yob"
                control={control}
                rules={{ required: 'Year of Birth is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Year of Birth"
                    type="number"
                    fullWidth
                    margin="normal"
                    error={!!errors.yob}
                    helperText={errors.yob?.message}
                  />
                )}
              />
            </Grid>
            {/* <Grid item xs={6}>
              <Controller
                name="mobile"
                control={control}
                rules={{ required: 'Mobile is required', pattern: { value: /^[0-9]{10}$/, message: 'Invalid mobile number' } }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Mobile"
                    fullWidth
                    margin="normal"
                    error={!!errors.mobile}
                    helperText={errors.mobile?.message}
                  />
                )}
              />
            </Grid> */}
            <Grid item xs={6}>
              <Controller
                name="aadhaar"
                control={control}
                rules={{ required: 'Aadhaar is required', pattern: { value: /^[0-9]{12}$/, message: 'Invalid Aadhaar number' } }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Aadhaar"
                    fullWidth
                    margin="normal"
                    error={!!errors.aadhaar}
                    helperText={errors.aadhaar?.message}
                  />
                )}
              />
            </Grid>
          </Grid>
          <DialogActions>
            <Box display="flex" justifyContent="center" width="100%">
              <Button type="submit" color="primary" autoFocus sx={{ mx: 1 }} variant="outlined">
                Submit
              </Button>
              <Button onClick={onClose} color="error" sx={{ mx: 1 }} variant="outlined">
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default VerificationFormDialog;
