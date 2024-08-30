import { Button, Card, Grid, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';
import Iconify from 'ui-component/iconify';
import AddKycData from './AddKyc';

const Kyc = () => {
  const [kycData, setKycData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const { _id } = useParams();

  const getKycData = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi(`api/documents/byId`, { userId: localStorage.getItem('user_id'), user_id: _id });
      if (response && response.status === 200) {
        setKycData(response?.data?.data);
        if (response?.data?.data) {
          setIsEditMode(true);
        }
      }
      setLoader(false);
    } catch (error) {
      console.log('Error', error);
    }
  };

  useEffect(() => {
    getKycData();
  }, []);

  const handleOpenAdd = () => {
    setOpenAdd(true);
  };

  const handleCloseAdd = () => setOpenAdd(false);

  return (
    <>
      <AddKycData
        open={openAdd}
        handleClose={handleCloseAdd}
        id={_id}
        getKyc={getKycData}
        setIsEditMode={setIsEditMode}
        kycData={kycData}
        isEditMode={isEditMode}
      />
      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Kyc Information</Typography>
        <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}>
          <Button variant="contained" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpenAdd}>
            {isEditMode ? 'Edit Bank Detail' : 'Add Bank Detail'}
          </Button>
        </Stack>
      </Stack>
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
            <Grid container spacing={1} style={{ marginLeft: '20px' }}>
              <Grid item xs={12}>
                <Box>
                  <h2>Bank detail</h2>
                </Box>
              </Grid>

              <Grid item xs={4}>
                <Box>
                  <h4>Aadhar Front</h4>
                  <img height={'50%'} width={'75%'} src={kycData?.aadhar_front} alt="No Img" />
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box>
                  <h4>Aadhar Back</h4>
                  <img height={'50%'} width={'75%'} src={kycData?.aadhar_back} alt="No Img" style={{ objectFit: 'cover' }} />
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box>
                  <h4>Pan Card</h4>
                  <img height={'50%'} width={'75%'} src={kycData?.pancard} alt="No Img" />
                </Box>
              </Grid>
            </Grid>
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default Kyc;
