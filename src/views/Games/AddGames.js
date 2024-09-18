import * as React from 'react';
import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import ClearIcon from '@mui/icons-material/Clear';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { FormLabel } from '@mui/material';
import { toast } from 'react-toastify';
import { postApi } from 'service/api';
import Compressor from 'compressorjs';

const AddGames = (props) => {
  const { open, handleClose, data, getGameData } = props;

  const userid = localStorage.getItem('id');

  // -----------  validationSchema
  const validationSchema = yup.object({
    title: yup.string().required('Game Title is required'),
    start_date: yup.date().required('Start Date is required'),
    end_date: yup.date().required('End Date is required'),
    winning_cost: yup.string().required('Wining Cost is required'),
    enroll_cost: yup.string().required('Enroll Cost is required'),
    image: yup.string().required('Image is required'),
    description: yup.string().required()
  });

  // -----------   initialValues
  const initialValues = {
    _id: data != null ? data._id : '',
    title: data != null ? data.title : '',
    start_date: data != null ? data.start_date : '',
    end_date: data != null ? data.end_date : '',
    winning_cost: data != null ? data.winning_cost : '',
    enroll_cost: data != null ? data.enroll_cost : '',
    description: data != null ? data.description : '',
    image: ''
  };

  // const [base64Image, setBase64Image] = useState('');

  // const toBase64 = (file) =>
  //   new Promise((resolve, reject) => {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => resolve(reader.result);
  //     reader.onerror = (error) => reject(error);
  //   });

  // const handleImageChange = async (event) => {
  //   const file = event.currentTarget.files[0];
  //   if (file) {
  //     const validFormats = ['image/png', 'image/jpeg', 'image/jpg'];
  //     if (!validFormats.includes(file.type)) {
  //       toast.error('Only PNG and JPG images are allowed');
  //       return;
  //     }
  //     new Compressor(file, {
  //       quality: 0.8,
  //       success(result) {
  //         const compressedFile = result;
  //         if (compressedFile.size <= 25600) {
  //           toBase64(compressedFile).then((base64Data) => {
  //             setBase64Image(base64Data);
  //             formik.setFieldValue('image', base64Data);
  //             formik.setFieldValue('image_name', compressedFile.name);
  //             formik.setFieldValue('image_size', compressedFile.size);
  //           });
  //         } else {
  //           toast.error('Image size must not exceed 25 KB');
  //         }
  //       },
  //       error(err) {
  //         console.error('Image compression error:', err);
  //         toast.error('Failed to compress image');
  //       }
  //     });
  //   }
  // };
  const addGames = async (values) => {
    if (data != null) {
      const editData = values;
      const result = await postApi('game/update', editData);
      getGameData();
    } else {
      console.log('values', values);
      const adddata = values;
      const result = await postApi('game/store', adddata);
      console.log('result', result);
      getGameData();
    }
  };
  const handleChange = (event) => {
    const { name, value } = event.target;
    let filteredValue;
    if (name === 'winning_cost') {
      filteredValue = value.replace(/\D/g, '').slice(0, 5);
    } else if (name === 'enroll_cost') {
      filteredValue = value.replace(/\D/g, '').slice(0, 5);
    }
    formik.setFieldValue(name, filteredValue);
  };
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      handleClose();
      addGames(values);
    }
  });

  return (
    <div>
      <Dialog open={open} aria-labelledby="scroll-dialog-title" aria-describedby="scroll-dialog-description">
        <DialogTitle
          id="scroll-dialog-title"
          style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <Typography variant="h6">Add New Games </Typography>
          <Typography>
            <ClearIcon onClick={handleClose} style={{ cursor: 'pointer' }} />
          </Typography>
        </DialogTitle>

        <DialogContent dividers>
          <form>
            <Grid container rowSpacing={3} columnSpacing={{ xs: 0, sm: 5, md: 4 }}>
              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Game Title</FormLabel>
                <TextField
                  id="title"
                  name="title"
                  size="small"
                  maxRows={10}
                  fullWidth
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  error={formik.touched.title && Boolean(formik.errors.title)}
                  helperText={formik.touched.title && formik.errors.title}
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
                  helperText="Image size must be 20 to 30 kb"
                  onChange={formik.handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Start Date</FormLabel>
                <TextField
                  name="start_date"
                  type="date"
                  size="small"
                  fullWidth
                  value={formik.values.start_date}
                  onChange={formik.handleChange}
                  error={formik.touched.start_date && Boolean(formik.errors.start_date)}
                  helperText={formik.touched.start_date && formik.errors.start_date}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>End Date</FormLabel>
                <TextField
                  name="end_date"
                  type="date"
                  size="small"
                  fullWidth
                  value={formik.values.end_date}
                  onChange={formik.handleChange}
                  error={formik.touched.end_date && Boolean(formik.errors.end_date)}
                  helperText={formik.touched.end_date && formik.errors.end_date}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Wining Cost</FormLabel>
                <TextField
                  id="winning_cost"
                  name="winning_cost"
                  size="small"
                  type="number"
                  fullWidth
                  value={formik.values.winning_cost}
                  onChange={handleChange}
                  error={formik.touched.winning_cost && Boolean(formik.errors.winning_cost)}
                  helperText={formik.touched.winning_cost && formik.errors.winning_cost}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Enroll Cost</FormLabel>
                <TextField
                  id="enroll_cost"
                  name="enroll_cost"
                  size="small"
                  type="number"
                  fullWidth
                  value={formik.values.enroll_cost}
                  onChange={handleChange}
                  error={formik.touched.enroll_cost && Boolean(formik.errors.enroll_cost)}
                  helperText={formik.touched.enroll_cost && formik.errors.enroll_cost}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12}>
                <FormLabel>Game Description</FormLabel>
                <TextField
                  id="description"
                  name="description"
                  size="small"
                  multiline
                  fullWidth
                  rows={4}
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  error={formik.touched.description && Boolean(formik.errors.description)}
                  helperText={formik.touched.description && formik.errors.description}
                />
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions>
          <Button
            type="submit"
            variant="contained"
            style={{ textTransform: 'capitalize' }}
            onClick={formik.handleSubmit}
            // startIcon={<FiSave />}
          >
            Save
          </Button>
          <Button
            type="reset"
            variant="outlined"
            style={{ textTransform: 'capitalize' }}
            color="error"
            onClick={() => {
              formik.resetForm();
              handleClose();
            }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AddGames;
