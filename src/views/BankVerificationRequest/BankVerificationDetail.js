import * as React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { Container, Box, Card, Grid, Button, Modal, Typography } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { postApi } from 'service/api';
import { Stack } from '@mui/system';

const BankVerificationDetails = () => {
  const { state } = useLocation();
  const [bankData, setBankData] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const getBankById = async () => {
    try {
      const response = await postApi(`documents/bankById`, { bank_id: state?.id });
      if (response && response.status === 200) {
        setBankData(response?.data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedImage('');
  };

  useEffect(() => {
    if (state) {
      getBankById();
    }
  }, [state]);

  console.log('state', state);
  const handleVerify = async () => {
    try {
      const resp = await postApi(`verify/bankAccount`, { user_id: state?.user_id, bank_id: state?.id });
      console.log('resp', resp);
    } catch (error) {
      console.log('error', error);
    }
  };
  return (
    <>
      <Container>
        <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
          <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
            Dashboard
          </Link>
          /
          <Link to="/dashboard/banks" style={{ textDecoration: 'none', fontSize: 16 }}>
            Banks
          </Link>
          /
          <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
            Bank Details
          </Link>
        </Stack>
        <Box sx={{ width: '100%', typography: 'body1' }}>
          <TableStyle>
            <Box width="100%">
              <Card style={{ height: '400px', paddingTop: '15px' }}>
                <Grid container spacing={1} style={{ marginLeft: '20px' }}>
                  <Grid item xs={9}>
                    <h2>Bank Details</h2>
                  </Grid>
                  <Grid item xs={2}>
                    <Button variant="contained" onClick={handleVerify}>
                      Verify
                    </Button>
                  </Grid>
                  <Grid item xs={4}>
                    <h4>Name</h4>
                    <p>{state?.name ? state?.name : '-'}</p>
                  </Grid>
                  <Grid item xs={4}>
                    <h4>Account Number</h4>
                    <p>{state?.bank_account_number ? state?.bank_account_number : '-'}</p>
                  </Grid>
                  <Grid item xs={4}>
                    <h4>IFSC Code</h4>
                    <p>{state?.ifsc_code ? state?.ifsc_code : '-'}</p>
                  </Grid>
                  <Grid item xs={4}>
                    <h4>Remark</h4>
                    <p>{bankData[0]?.remark ? bankData[0]?.remark : '-'}</p>
                  </Grid>
                  <Grid item xs={4}>
                    <h4>Reason</h4>
                    <p>{bankData[0]?.reasons ? bankData[0]?.reasons : '-'}</p>
                  </Grid>
                  <Grid item xs={4}>
                    <h4>Documents</h4>
                    <button
                      onClick={() => handleImageClick(bankData[0]?.bank_image)}
                      style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer' }}
                      aria-label="View full-size image"
                    >
                      <img src={bankData[0]?.bank_image} alt="Account Type" width="200" height="200" />
                    </button>
                  </Grid>
                </Grid>
              </Card>
            </Box>
          </TableStyle>
        </Box>
      </Container>

      {/* Modal for displaying the full-size image */}
      <Modal open={openModal} onClose={handleCloseModal} aria-labelledby="image-modal" aria-describedby="image-modal-description">
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            outline: 'none'
          }}
        >
          <Typography id="image-modal-description" sx={{ mt: 2 }}>
            <img src={selectedImage} alt="Full Size" style={{ maxWidth: '100%', maxHeight: '100vh' }} />
          </Typography>
          <Button variant="contained" onClick={handleCloseModal} sx={{ mt: 2 }}>
            Close
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default BankVerificationDetails;
