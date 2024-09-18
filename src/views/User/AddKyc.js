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

const AddKycData = (props) => {
  const { open, handleClose, id, getKyc, kycData, isEditMode } = props;

  const FILE_SIZE = 2 * 1024 * 1024; // 2MB size limit
  const SUPPORTED_FORMATS = ['image/jpg', 'image/jpeg', 'image/png'];

  const validationSchema = yup.object({
    aadhar_front: yup
      .string()
      .required('Aadhar Front is required')
      .test('fileSize', 'Aadhar Front is required', (value) => value && value.size <= FILE_SIZE)
      .test(
        'fileFormat',
        'Unsupported format. Please upload a .jpg or .png file',
        (value) => value && SUPPORTED_FORMATS.includes(value.type)
      ),
    aadhar_back: yup
      .mixed()
      .required('Aadhar Back is required')
      .test('fileSize', 'Aadhar Back is required', (value) => value && value.size <= FILE_SIZE)
      .test(
        'fileFormat',
        'Unsupported format. Please upload a .jpg or .png file',
        (value) => value && SUPPORTED_FORMATS.includes(value.type)
      ),
    pancard: yup
      .mixed()
      .required('Pan Card is required')
      .test('fileSize', 'Pan Card is required', (value) => value && value.size <= FILE_SIZE)
      .test(
        'fileFormat',
        'Unsupported format. Please upload a .jpg or .png file',
        (value) => value && SUPPORTED_FORMATS.includes(value.type)
      )
  });

  const initialValues = {
    user_id: id,
    aadhar_front: kycData != undefined ? kycData.aadhar_front : '',
    aadhar_back: kycData != undefined ? kycData.aadhar_back : '',
    pancard: kycData != undefined ? kycData.pancard : '',
    _id: kycData != undefined ? kycData._id : ''
  };

  const addBankDetails = async (values) => {
    if (kycData != undefined) {
      console.log('kycData', kycData._id);
      const editdata = new FormData();
      editdata.append('_id', kycData._id);
      editdata.append('user_id', values.user_id);
      editdata.append('aadhar_front', values.aadhar_front);
      editdata.append('aadhar_back', values.aadhar_back);
      editdata.append('pancard', values.pancard);
      const response = await postApi('api/documents/update', editdata);
      getKyc();
    } else {
      const data = new FormData();
      data.append('user_id', values.user_id);
      data.append('aadhar_front', values.aadhar_front);
      data.append('aadhar_back', values.aadhar_back);
      data.append('pancard', values.pancard);
      const response = await postApi('api/documents/store', data);
      getKyc();
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      addBankDetails(values);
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
                  <FormLabel>Aadhar Front </FormLabel>
                  <TextField
                    id="aadhar_front"
                    name="aadhar_front"
                    // size="small"
                    type="file"
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={(event) => {
                      formik.setFieldValue('aadhar_front', event.currentTarget.files[0]);
                    }}
                    error={formik.touched.aadhar_front && Boolean(formik.errors.aadhar_front)}
                    helperText={formik.touched.aadhar_front && formik.errors.aadhar_front}
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={12}>
                  <FormLabel>Aadhar Back </FormLabel>
                  <TextField
                    type="file"
                    id="aadhar_back"
                    name="aadhar_back"
                    size="small"
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={(event) => {
                      formik.setFieldValue('aadhar_back', event.currentTarget.files[0]);
                    }}
                    error={formik.touched.aadhar_back && Boolean(formik.errors.aadhar_back)}
                    helperText={formik.touched.aadhar_back && formik.errors.aadhar_back}
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={12}>
                  <FormLabel>Pan Card </FormLabel>
                  <TextField
                    type="file"
                    id="pancard"
                    name="pancard"
                    size="small"
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={(event) => {
                      formik.setFieldValue('pancard', event.currentTarget.files[0]);
                    }}
                    error={formik.touched.pancard && Boolean(formik.errors.pancard)}
                    helperText={formik.touched.pancard && formik.errors.pancard}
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
export default AddKycData;
