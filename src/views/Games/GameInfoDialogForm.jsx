import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Autocomplete, Box } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { getApi, postApi, putApi } from 'service/api';
const GameInfoDialogForm = ({ open, handleClose, editData, game_id, getInfoList }) => {
  const [languages, setLanguages] = useState([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      language: "",
      description: ''
    }
  });

  useEffect(() => {
    if (open) {
      fetchLanguages();
    }
  }, [open]);
  useEffect(() => {
    if (editData._id && languages?.length > 0) {
      const selectedLanguage = languages.find((item) => item.language === editData.language);
      reset({
        language: selectedLanguage || null,
        description: editData.description
      });
    } else {
      reset({});
    }
  }, [editData, languages]);
  const fetchLanguages = async () => {
    try {
      const response = await getApi('language/list');
      setLanguages(response?.data?.data || []);
    } catch (err) {
      console.error('Failed to fetch languages:', err);
      setLanguages([]);
    }
  };

  const onSubmit = async (data) => {
    console.log('Form Data:', data);
    try {
      const payload = {
        game_id,
        language:data?.language?.language,
        description:data?.description
      };
      const response = await (editData?._id ? putApi(`updateGameInfo/${editData?._id}`, payload) : postApi('addGameInfo', payload));
      if (response?.status == 200 || response?.status == 201) {
        getInfoList(game_id);
      }
    } catch (error) {
      console.log('error-->', error);
    } finally {
      onCancel();
    }
  };

  const onCancel = () => {
    reset({});
    handleClose();
  };

  return (
    <Dialog open={open} onClose={onCancel} fullWidth maxWidth="sm">
      <DialogTitle alignContent="center" justifyContent="center" display="flex" fontSize="20px">
        Add Game Info
      </DialogTitle>
      <DialogContent>
        <Box mt={2}>
          {/* Language Autocomplete */}
          <Controller
            name="language"
            control={control}
            rules={{ required: 'Language is required' }}
            render={({ field }) => (
              <Autocomplete
                {...field}
                options={languages}
                getOptionLabel={(option) => option.language || ''}
                onChange={(_, value) => field.onChange(value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Language"
                    variant="outlined"
                    error={!!errors.language}
                    helperText={errors.language?.message}
                  />
                )}
              />
            )}
          />
        </Box>

        <Box mt={3}>
          {/* Description Field */}
          <Controller
            name="description"
            control={control}
            rules={{ required: 'Description is required' }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                fullWidth
                multiline
                rows={4}
                variant="outlined"
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            )}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: 2 }}>
        <Button variant="outlined" color="primary" onClick={handleSubmit(onSubmit)}>
          Submit
        </Button>
        <Button variant="outlined" color="error" onClick={onCancel}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default GameInfoDialogForm;
