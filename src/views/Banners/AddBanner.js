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
  const { open, handleClose, getBanners } = props;

  const initialValues = {
    banner: ''
  };

  const addBanner = async (values) => {
    console.log('data', values);
    const data = new FormData();
    data.append('banner', values.banner);
    const response = await postApi('banner/store', data);
    getBanners();
  };

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: async (values) => {
      handleClose();
      addBanner(values);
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
          <Typography variant="h3">Add Bnner</Typography>
          <Typography>
            <ClearIcon onClick={handleClose} style={{ cursor: 'pointer' }} />
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <form onSubmit={formik.handleSubmit}>
            <DialogContentText id="scroll-dialog-description" tabIndex={-1}>
              <Grid container rowSpacing={3} columnSpacing={{ xs: 0, sm: 5, md: 4 }}>
                <Grid item xs={12} sm={12} md={12}>
                  <FormLabel>Banner </FormLabel>
                  <TextField
                    id="banner"
                    name="banner"
                    size="small"
                    type="file"
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={(event) => {
                      formik.setFieldValue('banner', event.currentTarget.files[0]);
                    }}
                    error={formik.touched.banner && Boolean(formik.errors.banner)}
                    helperText={formik.touched.banner && formik.errors.banner}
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
