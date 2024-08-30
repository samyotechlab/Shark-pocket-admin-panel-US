import React, { useState, useEffect } from 'react';
import { Button, Card, Grid, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useParams } from 'react-router-dom';
import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';
import AddBankDetail from './AddBankDetail';

const BankInfo = () => {
  const [loader, setLoader] = useState(false);
  const [bankData, setBankData] = useState({});
  const [openAdd, setOpenAdd] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const { _id } = useParams();

  const getAllBankDetail = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('bank_account/byId', { Id: localStorage.getItem('id'), user_id: _id });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setBankData(response?.data?.data);
        if (response?.data?.data) {
          setIsEditMode(true);
        }
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getAllBankDetail();
  }, []);

  const handleOpenAdd = () => {
    setOpenAdd(true);
  };

  const handleCloseAdd = () => setOpenAdd(false);

  return (
    <>
      <AddBankDetail
        open={openAdd}
        handleClose={handleCloseAdd}
        id={_id}
        getBankData={getAllBankDetail}
        setIsEditMode={setIsEditMode}
        bankData={bankData}
        isEditMode={isEditMode}
      />
      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Bank Information</Typography>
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
                <h2>Bank detail</h2>
              </Grid>

              <Grid item xs={4}>
                <h4>Bank Name</h4>
                {loader ? '' : <p>{bankData?.bank_name ? bankData?.bank_name : '-'}</p>}
              </Grid>
              <Grid item xs={4}>
                <h4>Account number</h4>
                {loader ? '' : <p>{bankData?.account_no ? bankData?.account_no : '-'}</p>}
              </Grid>
              <Grid item xs={4}>
                <h4>Ifsc Code</h4>
                {loader ? '' : <p>{bankData?.ifsc_code ? bankData?.ifsc_code : '-'}</p>}
              </Grid>
            </Grid>
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};

export default BankInfo;
