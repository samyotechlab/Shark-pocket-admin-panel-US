import React, { useState, useEffect } from 'react';
import { Button, Modal, Box, TextField, IconButton, Typography } from '@mui/material';
import { Formik, FieldArray, Form } from 'formik';
import * as Yup from 'yup';
import { AddCircle, RemoveCircle } from '@mui/icons-material';
import { postApi } from 'service/api';

const RangeModal = ({ open, handleClose, totalUsers, apiRanges, game_id, getAllLeaderBoard }) => {
  const validationSchema = Yup.object().shape({
    ranges: Yup.array()
      .of(
        Yup.object().shape({
          startRange: Yup.number()
            .required('Start Range is required')
            .min(1, 'Start range must be at least 1')
            .test('lessThanEnd', 'Start range must be less than end range', function (value) {
              return value < this.parent.endRange;
            })
            .max(totalUsers, `Start range must be less than ${totalUsers}`),
          endRange: Yup.number()
            .required('End Range is required')
            .moreThan(Yup.ref('startRange'), 'End range must be greater than start range')
            .max(totalUsers, `End range must be less than ${totalUsers}`),
          value: Yup.string().required('Value is required')
        })
      )
      .min(1, 'At least one range is required')
  });

  const [initialValues, setInitialValues] = useState({
    ranges: apiRanges || [{ startRange: '', endRange: '', value: '' }]
  });
  console.log('apiRanges', apiRanges);
  console.log('initialValues', initialValues);
  useEffect(() => {
    if (apiRanges) {
      setInitialValues({ ranges: apiRanges });
    }
  }, [apiRanges]);

  const handleSubmit = async (values) => {
    console.log('Submitted Ranges:', values);
    try {
      const response = await postApi('api/userWinningRange/add', { game_id: game_id, ranges: values.ranges });
      console.log('Response:', response);
      if (response && response.status == 201) {
        getAllLeaderBoard();
      }
    } catch (err) {
      console.log('Error:', err);
    } finally {
      handleClose();
    }
  };
  return (
    <Modal open={open} onClose={handleClose} fullWidth maxWidth="lg">
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 500,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          borderRadius: 2
        }}
      >
        <Typography variant="h3" textAlign="center" mb={2}>
          Select Winning Range
        </Typography>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          enableReinitialize
          onSubmit={(values) => {
            handleSubmit(values);
          }}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <FieldArray name="ranges">
                {({ push, remove }) => (
                  <>
                    {values.ranges.map((range, index) => (
                      <Box key={index} display="flex" alignItems="center" gap={1} mb={2}>
                        <TextField
                          fullWidth
                          label="Start Range"
                          name={`ranges[${index}].startRange`}
                          type="number"
                          value={range.startRange}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.ranges?.[index]?.startRange && Boolean(errors.ranges?.[index]?.startRange)}
                          helperText={touched.ranges?.[index]?.startRange && errors.ranges?.[index]?.startRange}
                        />
                        <TextField
                          fullWidth
                          label="End Range"
                          name={`ranges[${index}].endRange`}
                          type="number"
                          value={range.endRange}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.ranges?.[index]?.endRange && Boolean(errors.ranges?.[index]?.endRange)}
                          helperText={touched.ranges?.[index]?.endRange && errors.ranges?.[index]?.endRange}
                        />
                        <TextField
                          fullWidth
                          label="Value"
                          name={`ranges[${index}].value`}
                          value={range.value}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.ranges?.[index]?.value && Boolean(errors.ranges?.[index]?.value)}
                          helperText={touched.ranges?.[index]?.value && errors.ranges?.[index]?.value}
                        />
                        <IconButton onClick={() => remove(index)} color="error" disabled={values.ranges.length === 1}>
                          <RemoveCircle />
                        </IconButton>
                      </Box>
                    ))}
                    <Button
                      startIcon={<AddCircle />}
                      variant="outlined"
                      //   disabled={isAddDisabled}
                      fullWidth
                      onClick={() => push({ startRange: '', endRange: '', value: '' })}
                    >
                      Add Range
                    </Button>
                  </>
                )}
              </FieldArray>
              <Box mt={3} display="flex" justifyContent="space-between">
                <Button variant="contained" color="error" onClick={handleClose}>
                  Cancel
                </Button>
                <Button type="submit" variant="contained" color="primary">
                  Submit
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      </Box>
    </Modal>
  );
};

export default RangeModal;
