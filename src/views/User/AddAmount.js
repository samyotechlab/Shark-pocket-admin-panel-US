import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import { FormLabel, Grid, TextField } from '@mui/material';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';
import ClearIcon from '@mui/icons-material/Clear';
import { IconButton } from '@mui/material';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { postApi } from '../../service/api';

const AddAmount = (props) => {
  const { open, handleClose, id, getDepositeWallet, amount } = props;
  const validationSchema = yup.object({
    transaction_amount: yup.string().required('Bank Name is required')
  });

  const initialValues = {
    user_id: id,
    transaction_amount: ''
  };
  const addAmount = async (values) => {
    const data = values;
    const response = await postApi('wallet/addUserBalance', data);
    console.log('response', response);
    getDepositeWallet();
    handleClose();
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      handleClose();
      addAmount(values);
    }
  });

  return (
    <div>
      <Dialog open={open} onClose={handleClose} aria-labelledby="scroll-dialog-title" aria-describedby="scroll-dialog-description">
        <DialogTitle
          id="scroll-dialog-title"
          style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <Typography variant="h3">Add Amount</Typography>
          <Typography>
            <ClearIcon onClick={handleClose} style={{ cursor: 'pointer' }} />
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <form onSubmit={formik.handleSubmit}>
            <DialogContentText id="scroll-dialog-description" tabIndex={-1}>
              <Grid container rowSpacing={3} columnSpacing={{ xs: 0, sm: 5, md: 4 }}>
                <Grid item xs={12} sm={12} md={12}>
                  <FormLabel>Amount</FormLabel>
                  <TextField
                    id="transaction_amount"
                    name="transaction_amount"
                    label=""
                    size="small"
                    type="text"
                    placeholder="Amount"
                    fullWidth
                    value={formik.values.transaction_amount}
                    onChange={formik.handleChange}
                    error={formik.touched.transaction_amount && Boolean(formik.errors.transaction_amount)}
                    helperText={formik.touched.transaction_amount && formik.errors.transaction_amount}
                  />
                </Grid>
              </Grid>
            </DialogContentText>
            <DialogActions>
              <Button variant="contained" color="primary" type="submit">
                Save
              </Button>
              <Button
                onClick={() => {
                  formik.resetForm();
                  handleClose();
                }}
                variant="outlined"
                color="error"
              >
                Cancel
              </Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
export default AddAmount;
