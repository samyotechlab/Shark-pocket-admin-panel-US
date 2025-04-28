// /* eslint-disable react/prop-types */
import * as React from 'react';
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
import {  postApi } from '../../service/api';

const EditGames = (props) => {
  const { open, handleClose, data, getGameData } = props;
  const userId = localStorage.getItem('user_id');
  // -----------  validationSchema
  const validationSchema = yup.object({
    name: yup.string().required('First Name is required'),
    mobile: yup
      .string()
      .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
      .required('Phone number is required'),
    specification: yup.string().required('Specification is required'),
    age: yup.string().required('Age is required'),
    address: yup.string().required('Address is required')
  });

  // -----------   initialValues
  const initialValues = {
    user_id: userId,
    _id: data._id,
    title: data.title,
    description: data.description,
    start_date: data.start_date,
    end_date: data.end_date,
    winning_cost: data.winning_cost,
    enroll_cost: data.enroll_cost,
    image: ''
  };
  const editGames = async (values) => {
    const data = new FormData();
    data.append('user_id', values.user_id);
    data.append('_id', values._id);
    data.append('name', values.title);
    data.append('mobile', values.description);
    data.append('specification', values.start_date);
    data.append('age', values.end_date);
    data.append('address', values.winning_cost);
    data.append('certification_img', values.enroll_cost);
    data.append('achievement_img', values.image);

    const result = await postApi('game/update', data);
    getGameData();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    let filteredValue;

    if (name === 'winning_cost') {
      filteredValue = value.replace(/\D/g, '').slice(0, 10);
    } else if (name === 'enroll_cost') {
      filteredValue = value.replace(/\D/g, '').slice(0, 3);
    }

    formik.setFieldValue(name, filteredValue);
  };

  // formik
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      console.log('values', values);
      handleClose();
      editGames(values);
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
          <Typography variant="h3">Edit Trainer</Typography>
          <Typography>
            <ClearIcon onClick={handleClose} style={{ cursor: 'pointer' }} />
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <form>
            <DialogContentText id="scroll-dialog-description" tabIndex={-1}>
              <Grid container rowSpacing={3} columnSpacing={{ xs: 0, sm: 5, md: 4 }}>
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Title</FormLabel>
                  <TextField
                    id="title"
                    name="title"
                    size="small"
                    placeholder="Title"
                    inputProps={{ maxLength: 40 }}
                    maxRows={10}
                    fullWidth
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    error={formik.touched.title && Boolean(formik.errors.title)}
                    helperText={formik.touched.title && formik.errors.title}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Description</FormLabel>
                  <TextField
                    id="description"
                    name="description"
                    type="text"
                    size="small"
                    placeholder="Description"
                    inputProps={{ maxLength: 100 }}
                    fullWidth
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    error={formik.touched.description && Boolean(formik.errors.description)}
                    helperText={formik.touched.description && formik.errors.description}
                  />
                </Grid>
                {/* <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Start Date</FormLabel>
                  <TextField
                    id="start_date"
                    name="start_date"
                    type="date"
                    onChange={formik.handleChange}
                    size="small"
                    fullWidth
                    value={formik.values.start_date}
                    error={formik.touched.start_date && Boolean(formik.errors.start_date)}
                    helperText={formik.touched.start_date && formik.errors.start_date}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>End Date</FormLabel>
                  <TextField
                    id="end_date"
                    name="end_date"
                    type="date"
                    onChange={formik.handleChange}
                    size="small"
                    fullWidth
                    value={formik.values.end_date}
                    error={formik.touched.end_date && Boolean(formik.errors.end_date)}
                    helperText={formik.touched.end_date && formik.errors.end_date}
                  />
                </Grid> */}

                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Winning Cost</FormLabel>
                  <TextField
                    id="winning_cost"
                    name="winning_cost"
                    type="text" // Change to text to use maxLength
                    inputMode="numeric"
                    onChange={handleChange}
                    size="small"
                    placeholder="winning_cost"
                    fullWidth
                    value={formik.values.winning_cost}
                    // onChange={formik.handleChange}
                    error={formik.touched.winning_cost && Boolean(formik.errors.winning_cost)}
                    helperText={formik.touched.winning_cost && formik.errors.winning_cost}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Enroll Cost</FormLabel>
                  <TextField
                    id="enroll_cost"
                    name="enroll_cost"
                    type="text"
                    inputMode="numeric"
                    onChange={handleChange}
                    size="small"
                    placeholder="enroll_cost"
                    fullWidth
                    value={formik.values.enroll_cost}
                    // onChange={formik.handleChange}
                    error={formik.touched.enroll_cost && Boolean(formik.errors.enroll_cost)}
                    helperText={formik.touched.enroll_cost && formik.errors.enroll_cost}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <FormLabel>Image</FormLabel>
                  <TextField
                    id="image"
                    name="image"
                    type="file"
                    size="small"
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={(event) => {
                      formik.setFieldValue('image', event.currentTarget.files[0]);
                    }}
                  />
                </Grid>
              </Grid>
            </DialogContentText>
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={formik.handleSubmit} variant="contained" color="primary" type="submit">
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
      </Dialog>
    </div>
  );
};

export default EditGames;
