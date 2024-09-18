/* eslint-disable react/prop-types */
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
import { useFormik } from 'formik';
import * as yup from 'yup';
import { postApi } from 'service/api';

const AddWinningAmount = (props) => {
  const { open, handleClose, data, getAllLeaderBoard } = props;
  const id = data._id;
  // -----------  validationSchema
  const validationSchema = yup.object({
    winning_amount: yup.string().required('amount is required')
  });

  // -----------   initialValues
  const initialValues = {
    winning_amount: ''
  };

  // add Lead api
  const addAmount = async (values) => {
    const data = values;
    const response = await postApi(`winningsAmount/${id}`, data);
    if (response.data) {
      getAllLeaderBoard();
    }
  };

  // formik
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      console.log('values', values);
      addAmount(values);
      handleClose();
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
          <Typography variant="h4">
            Add Winning Amount to
            <b>
              ({data.userName}) for this ticket {data.ticketTitle}
            </b>
          </Typography>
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
                    id="winning_amount"
                    name="winning_amount"
                    type="Number"
                    size="small"
                    placeholder="Amount"
                    fullWidth
                    value={formik.values.winning_amount}
                    onChange={formik.handleChange}
                    error={formik.touched.winning_amount && Boolean(formik.errors.winning_amount)}
                    helperText={formik.touched.winning_amount && formik.errors.winning_amount}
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

export default AddWinningAmount;
