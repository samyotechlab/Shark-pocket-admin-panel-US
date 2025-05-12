import * as React from 'react';
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Grid,
  TextField,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import { postApi } from 'service/api';

const formatDate = (dateString) => {
  if (!dateString) return '';

  if (dateString.includes('-') && dateString.split('-')[2].length === 4) {
    const [day, month, year] = dateString.split('-');
    return `${year}-${month}-${day}`;
  }

  const date = new Date(dateString);
  return isNaN(date.getTime()) ? dateString : date.toISOString().split('T')[0];
};

const AddGames = (props) => {
  const { open, handleClose, data, getGameData } = props;

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      _id: '',
      title: '',
      start_date: '',
      end_date: '',
      winning_cost: '0',
      enroll_cost: '',
      description: '',
      image: null,
      winning_price: '',
      minmum_ticket_count:"",
      game_info: '',
      frequency: 'weekly',
      questions: '',
    },
    mode: 'all'
  });

  // Prefill data when editing
  useEffect(() => {
    if (data) {
      setValue('_id', data._id || '');
      setValue('title', data.title || '');
      setValue('start_date', formatDate(data.start_date));
      setValue('end_date', formatDate(data.end_date));
      setValue('winning_cost', data.winning_cost || '0');
      setValue('enroll_cost', data.enroll_cost || '');
      setValue("minmum_ticket_count",data.minmum_ticket_count)
      setValue('description', data.description || '');
      setValue('image', data.image_name || '');
      setValue('winning_price', data.winning_price || '');
      setValue('game_info', data.game_info || data.description || '');
      setValue('questions', data.questions || '');
    } else {
      reset();
    }
  }, [data, setValue, reset]);

  const onSubmit = async (values) => {
    handleClose();

    const formData = new FormData();
    Object.keys(values).forEach((key) => {
      formData.append(key, values[key]);
    });

    const result = data ? await postApi('game/update', formData) : await postApi('game/store', formData);

    console.log('result', result);
    getGameData();  
  };
  return (
    <Dialog open={open} maxWidth="md">
      <DialogTitle style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h3" style={{ flex: 1, textAlign: 'center' }}>
          {data ? 'Edit Game' : 'Add New Game'}
        </Typography>
        <ClearIcon onClick={handleClose} style={{ cursor: 'pointer' }} />
      </DialogTitle>

      <DialogContent dividers>
        <form>
          <Grid container rowSpacing={3} columnSpacing={{ xs: 0, sm: 5, md: 4 }}>
            <Grid item xs={12} sm={6}>
              <FormLabel>Game Title</FormLabel>
              <TextField
                {...register('title', { required: 'Game Title is required' })}
                size="small"
                fullWidth
                error={!!errors?.title}
                helperText={errors?.title?.message}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormLabel>Image</FormLabel>
              <TextField
                type="file"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                helperText="Image size must be 20 to 30 KB"
                onChange={(e) => setValue('image', e.target.files?.[0])}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormLabel>Start Date</FormLabel>
              <TextField
                type="date"
                size="small"
                fullWidth
                {...register('start_date', { required: 'Start Date is required' })}
                error={!!errors?.start_date}
                helperText={errors?.start_date?.message}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormLabel>End Date</FormLabel>
              <TextField
                type="date"
                size="small"
                fullWidth
                {...register('end_date', { required: 'End Date is required' })}
                error={!!errors?.end_date}
                helperText={errors?.end_date?.message}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormLabel>Winning Cost</FormLabel>
              <TextField size="small" type="number" fullWidth disabled {...register('winning_cost')} />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormLabel>Enroll Cost</FormLabel>
              <TextField
                size="small"
                type="number"
                fullWidth
                {...register('enroll_cost', { required: 'Enroll Cost is required' })}
                error={!!errors?.enroll_cost}
                helperText={errors?.enroll_cost?.message}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormLabel>Winning Price</FormLabel>
              <TextField size="small" fullWidth {...register('winning_price')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormLabel>Frequency</FormLabel>
              <Controller
                name="frequency"
                control={control}
                render={({ field }) => (
                  <RadioGroup {...field} row>
                    <FormControlLabel value="daily" control={<Radio />} label="Daily" />
                    <FormControlLabel value="weekly" control={<Radio />} label="Weekly" />
                  </RadioGroup>
                )}
              />
            </Grid>
        
            <Grid item xs={12} sm={6}>
              <FormLabel>Question</FormLabel>
              <TextField size="small" fullWidth {...register('questions')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormLabel>Minimum Ticket Count</FormLabel>
              <TextField
                size="small"
                type="number"
                fullWidth
                {...register('minmum_ticket_count', { required: 'minmum ticket count is required' })}
                error={!!errors?.minmum_ticket_count}
                helperText={errors?.minmum_ticket_count?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <FormLabel>Game Description</FormLabel>
              <TextField
                size="small"
                multiline
                fullWidth
                rows={4}
                {...register('description', { required: 'Description is required' })}
                error={!!errors?.description}
                helperText={errors?.description?.message}
              />
            </Grid>
{/* 
            <Grid item xs={12}>
              <FormLabel>Game Info</FormLabel>
              <TextField size="small" multiline fullWidth rows={4} {...register('game_info')} />
            </Grid> */}
          </Grid>
        </form>
      </DialogContent>

      <DialogActions>
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', margin: '0 auto', gap: '10px' }}>
          <Button variant="contained" onClick={handleSubmit(onSubmit)}>
            Save
          </Button>
          <Button variant="outlined" color="error" onClick={handleClose}>
            Cancel
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default AddGames;
