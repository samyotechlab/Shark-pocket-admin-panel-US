/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import { FormControl, FormControlLabel, FormHelperText, FormLabel, Grid, TextField } from '@mui/material';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';
import ClearIcon from '@mui/icons-material/Clear';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import Palette from '../../ui-component/ThemePalette';
import { encryptionPostApi, postApi } from 'service/api';
import ConfirmationModal from 'views/User/ConfirmationModal';
import { encryptData } from 'utils/encryptData';

const ApprovedRequest = (props) => {
  const { open, handleClose, data, getWithDrawRequest, setSendRequest, rowData } = props;
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');

  const validationSchema = yup.object({
    user_name: yup.string().required('Title is required'),
    amount: yup.string().required('Description is required')
  });

  const initialValues = {
    _id: data._id,
    user_id: data != null ? data.user_id : '',
    user_name: data != null ? data.user_name : '',
    amount: data != null ? data.amount : '',
    paying_amount: data != null ? data.paying_amount : '',
  };

  // add Lead api
  const approvedRequest = async (values) => {
    const payload = { ...values, rowData: rowData };
    const data = payload;
    const key = 'sharkpocketdevelopedbysamyoindoreteam';
    console.log('data',data)
    const encryptedData = encryptData(key, data);
    console.log('encryptedData', encryptedData);
    const response = await encryptionPostApi('withdraw_request/approve',{ encryptedData });
    console.log('response', response);
    if (response && response?.status == 200) {
      getWithDrawRequest();
    }
  };

  // formik
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setSendRequest(false);
      setOpenConfirmation(true);
      setMessage(`Do you really want to approve this withdraw request of ${values.user_name}  for ₹ ${values.paying_amount} ?`);
    }
  });
  const handleConfirm = () => {
    approvedRequest(formik.values);
    setOpenConfirmation(false);
    handleClose();
  };
  return (
    <div>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} />
      <Dialog open={open} onClose={handleClose} aria-labelledby="scroll-dialog-title" aria-describedby="scroll-dialog-description">
        <DialogTitle
          id="scroll-dialog-title"
          style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <Typography variant="h4">
            Total Wallet amount of{' '}
            <b>
              {data.user_name} : ₹ {data.user_total_balance}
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
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>User Name</FormLabel>
                  <TextField
                    id="user_name"
                    name="user name"
                    type="text"
                    disabled
                    size="small"
                    placeholder="Title"
                    fullWidth
                    value={formik.values.user_name}
                    onChange={formik.handleChange}
                    error={formik.touched.user_name && Boolean(formik.errors.user_name)}
                    helperText={formik.touched.user_name && formik.errors.user_name}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Requested Amount</FormLabel>
                  <TextField
                    id="amount"
                    disabled
                    name="amount"
                    type="text"
                    placeholder="Requested Amount"
                    size="small"
                    fullWidth
                    value={formik.values.amount}
                    onChange={formik.handleChange}
                    error={formik.touched.amount && Boolean(formik.errors.amount)}
                    helperText={formik.touched.amount && formik.errors.amount}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Paying Amount</FormLabel>
                  <TextField
                    disabled
                    id="paying_amount"
                    name="paying_amount"
                    type="text"
                    size="small"
                    placeholder="Paying Amount"
                    fullWidth
                    value={formik.values.paying_amount}
                    onChange={formik.handleChange}
                    error={formik.touched.paying_amount && Boolean(formik.errors.paying_amount)}
                    helperText={formik.touched.paying_amount && formik.errors.paying_amount}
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

export default ApprovedRequest;
