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
import { toast } from 'react-toastify';
import Palette from '../../ui-component/ThemePalette';
import { getApi, postApi, getByPostApi } from '../../service/api';

const AddBankDetail = (props) => {
  const { open, handleClose, id, getBankData, bankData, isEditMode } = props;
  const validationSchema = yup.object({
    bank_name: yup.string().required('Bank Name is required'),
    account_no: yup.string().required('Account Number is required'),
    ifsc_code: yup.string().required('IFSC code is required')
  });

  const initialValues = {
    user_id: id,
    bank_name: bankData != undefined ? bankData.bank_name : '',
    account_no: bankData != undefined ? bankData.account_no : '',
    ifsc_code: bankData != undefined ? bankData.ifsc_code : '',
    _id: bankData != undefined ? bankData._id : ''
  };
  const addBankDetails = async (values) => {
    if (bankData != undefined) {
      const editData = values;
      const response = await postApi('bank_account/update', editData);
      getBankData();
    } else {
      const data = values;
      const response = await postApi('bank_account/store', data);
      getBankData();
      handleClose();
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      handleClose();
      addBankDetails(values);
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
          <Typography variant="h3">Add Bank Details</Typography>
          <Typography>
            <ClearIcon onClick={handleClose} style={{ cursor: 'pointer' }} />
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <form onSubmit={formik.handleSubmit}>
            <DialogContentText id="scroll-dialog-description" tabIndex={-1}>
              <Grid container rowSpacing={3} columnSpacing={{ xs: 0, sm: 5, md: 4 }}>
                <Grid item xs={12} sm={12} md={12}>
                  <FormLabel>Bank Name</FormLabel>
                  <TextField
                    id="bank_name"
                    name="bank_name"
                    label=""
                    size="small"
                    type="text"
                    placeholder="Bank Name"
                    fullWidth
                    value={formik.values.bank_name}
                    onChange={formik.handleChange}
                    error={formik.touched.bank_name && Boolean(formik.errors.bank_name)}
                    helperText={formik.touched.bank_name && formik.errors.bank_name}
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={12}>
                  <FormLabel>Account Number</FormLabel>
                  <TextField
                    id="account_no"
                    name="account_no"
                    label=""
                    size="small"
                    multiline
                    type="number"
                    placeholder="Account Number"
                    fullWidth
                    value={formik.values.account_no}
                    onChange={formik.handleChange}
                    error={formik.touched.account_no && Boolean(formik.errors.account_no)}
                    helperText={formik.touched.account_no && formik.errors.account_no}
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={12}>
                  <FormLabel>IFSC Code</FormLabel>
                  <TextField
                    type="text"
                    id="ifsc_code"
                    name="ifsc_code"
                    label=""
                    size="small"
                    placeholder="IFSC Code"
                    fullWidth
                    value={formik.values.ifsc_code}
                    onChange={formik.handleChange}
                    error={formik.touched.ifsc_code && Boolean(formik.errors.ifsc_code)}
                    helperText={formik.touched.ifsc_code && formik.errors.ifsc_code}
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
export default AddBankDetail;
