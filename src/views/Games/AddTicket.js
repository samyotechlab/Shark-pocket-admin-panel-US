/* eslint-disable react/prop-types */
import * as React from 'react';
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

import { postApi } from 'service/api';

const AddTicket = (props) => {
  const { open, handleClose, data, id, getAllTickets } = props;
  const userid = localStorage.getItem('user_id');

  // -----------  validationSchema
  const validationSchema = yup.object({
    title: yup.string().required('Ticket Title is required'),
    entries: yup.string().required('Entries is required'),
    price: yup.string().required('Price is required'),
    minimum_ticket_count: yup.string().required('Minimum Ticket Count is required')
  });

  // -----------   initialValues
  const initialValues = {
    _id: data != null ? data._id : '',
    title: data != null ? data.title : '',
    entries: data != null ? data.entries : '',
    price: data != null ? data.price : '',
    minimum_ticket_count: data != null ? data.minimum_ticket_count : '',
    game_id: id
  };

  const addTickets = async (values) => {
    if (data != null) {
      const editData = values;
      const result = await postApi('ticket/update', editData);
      getAllTickets();
    } else {
      console.log('values', values);
      const adddata = values;
      const result = await postApi('ticket/store', adddata);
      getAllTickets();
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    let filteredValue = value;

    if (['entries', 'price', 'minimum_ticket_count'].includes(name)) {
      filteredValue = value.replace(/\D/g, '').slice(0, 5);
    }

    formik.setFieldValue(name, filteredValue);
  };

  // formik
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      handleClose();
      addTickets(values);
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
          <Typography variant="h6">Add New Tickets</Typography>
          <Typography>
            <ClearIcon onClick={handleClose} style={{ cursor: 'pointer' }} />
          </Typography>
        </DialogTitle>

        <DialogContent dividers>
          <form>
            <Grid container rowSpacing={3} columnSpacing={{ xs: 0, sm: 5, md: 4 }}>
              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Title</FormLabel>
                <TextField
                  id="title"
                  name="title"
                  size="small"
                  fullWidth
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  error={formik.touched.title && Boolean(formik.errors.title)}
                  helperText={formik.touched.title && formik.errors.title}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Entries</FormLabel>
                <TextField
                  id="entries"
                  name="entries"
                  size="small"
                  type="number"
                  fullWidth
                  value={formik.values.entries}
                  onChange={handleChange}
                  error={formik.touched.entries && Boolean(formik.errors.entries)}
                  helperText={formik.touched.entries && formik.errors.entries}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Price</FormLabel>
                <TextField
                  id="price"
                  name="price"
                  size="small"
                  type="number"
                  fullWidth
                  value={formik.values.price}
                  onChange={handleChange}
                  error={formik.touched.price && Boolean(formik.errors.price)}
                  helperText={formik.touched.price && formik.errors.price}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={6}>
                <FormLabel>Minimum Ticket Count</FormLabel>
                <TextField
                  id="minimum_ticket_count"
                  name="minimum_ticket_count"
                  size="small"
                  type="number"
                  fullWidth
                  value={formik.values.minimum_ticket_count}
                  onChange={handleChange}
                  error={formik.touched.minimum_ticket_count && Boolean(formik.errors.minimum_ticket_count)}
                  helperText={formik.touched.minimum_ticket_count && formik.errors.minimum_ticket_count}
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

export default AddTicket;
