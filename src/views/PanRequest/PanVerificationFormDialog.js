import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Box, Typography } from '@mui/material';
import { postApi } from 'service/api';

const PanVerificationFormDialog = ({ open, onClose,selectedRowId,getAadharList }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      pan: '',
      name: ''
    }
  });
  const handleClose = () => {
    reset({});
    onClose();
  };

  const onSubmit = async (values) => {
    const obj = {
      name: values.name,
      mobile: values.pan,
      user_id: selectedRowId
    };

    const result = await postApi('api/manualPanVerification', obj);

    getAadharList();
    handleClose();
    //   getAadharList();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <Box textAlign="center">
        <DialogTitle>
          {' '}
          <Typography variant="h3">PAN Verification Form</Typography>
        </DialogTitle>
      </Box>

      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Controller
              name="pan"
              control={control}
              rules={{
                required: 'PAN is required',
                pattern: {
                  value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                  message: 'Invalid PAN number'
                }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="PAN Number"
                  fullWidth
                  margin="normal"
                  error={!!errors.pan}
                  helperText={errors.pan?.message}
                  sx={{ width: '300px' }}
                />
              )}
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Controller
              name="name"
              control={control}
              rules={{
                required: 'Name is required',
                // pattern: {
                //   value: /^[A-Z]$/,
                //   message: 'Invalid Name'
                // }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="PAN Name"
                  fullWidth
                  margin="normal"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  sx={{ width: '300px' }} // Adjust width as needed
                />
              )}
            />
          </Box>
          <DialogActions>
            <Box display="flex" justifyContent="center" width="100%">
              <Button type="submit" color="primary" autoFocus sx={{ mx: 1 }} variant="outlined">
                Submit
              </Button>
              <Button onClick={handleClose} color="error" sx={{ mx: 1 }} variant="outlined">
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PanVerificationFormDialog;
