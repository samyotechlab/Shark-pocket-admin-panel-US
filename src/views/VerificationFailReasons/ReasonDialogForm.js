/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import React, { useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Box } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { postApi, putApi } from 'service/api';
import { toast } from 'react-toastify';

const ReasonDialogForm = ({ open, handleClose, defaultValues, mode, setSelectedRow, getReasonData, title }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: defaultValues
  });
  const isLanguage = title == 'Language';

  useEffect(() => {
    reset({ reason: title ? (isLanguage ? defaultValues.language : defaultValues?.title) : defaultValues?.reason });
  }, [defaultValues]);

  const Tittle = title ? title : 'Reason';

  const onSubmit = async (data) => {
    const titleData = {
      title: data.reason
    };
    const languageData = {
      language: data?.reason?.toUpperCase()
    };
    if (!defaultValues._id) {
      try {
        const url = title ? (isLanguage ? 'language/store' : 'supportTitle/store') : 'reason/store';
        const response = await postApi(url, title ? (isLanguage ? languageData : titleData) : data);
        console.log(response);
        toast.success(`${Tittle} added successfully`);
        getReasonData();
      } catch (error) {
        console.log(error);
      } finally {
        onClose();
      }
    } else {
      try {
        const url = title ? (isLanguage ? 'language/update' : 'supportTitle/update') : 'reason/update';
        const response = await putApi(`${url}/${defaultValues._id}`, title ? (isLanguage ? languageData : titleData) : data);
        console.log(response);
        getReasonData();
      } catch (error) {
        console.log(error);
      } finally {
        onClose();
      }
    }
  };

  const onClose = () => {
    reset({});
    setSelectedRow({});
    handleClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <Box textAlign="center">
        <DialogTitle variant="h3">{mode === 'add' ? `Add  ${Tittle}` : `Edit  ${Tittle}`}</DialogTitle>
      </Box>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="reason"
            control={control}
            rules={{ required: isLanguage ? 'Language is Required' : 'Reason is required' }}
            render={({ field }) => (
              <TextField
                {...field}
                autoFocus
                margin="dense"
                label={isLanguage ? 'Language Name' : 'Fail Reason'}
                fullWidth
                variant="outlined"
                error={!!errors?.reason}
                helperText={errors?.reason?.message}
              />
            )}
          />

          <DialogActions>
            <Box display="flex" justifyContent="center" width="100%">
              <Button type="submit" color="primary" autoFocus sx={{ mx: 1 }} variant="outlined">
                {mode === 'add' ? 'Add' : 'Update'}
              </Button>
              <Button onClick={onClose} color="error" sx={{ mx: 1 }} variant="outlined">
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ReasonDialogForm;
