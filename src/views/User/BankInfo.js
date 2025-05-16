import React, { useState, useEffect } from 'react';
import { Button, Card, Grid, Typography, CardContent } from '@mui/material';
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
      console.log("response of bank ",response.data.data)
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
      <Box sx={{ padding: 2, maxWidth: '1200px', margin: '0 auto' }}>
        <Card
          elevation={3}
          sx={{
            borderRadius: '8px',
            mb: 3,
          }}
        >
          <CardContent sx={{ padding: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
              Bank Detail
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2"
                  color="text.secondary"
                  sx={{
                    color: 'black',
                    fontWeight: '500'
                  }}
                >
                  Bank Name
                </Typography>
                <Typography variant="body1">
                  {loader ? 'Loading...' : bankData?.bank_name || '-'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary"
                  sx={{
                    color: 'black',
                    fontWeight: '500'
                  }}
                >
                  Account Number
                </Typography>
                <Typography variant="body1">
                  {loader ? 'Loading...' : bankData?.account_no || '-'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary"
                  sx={{
                    color: 'black',
                    fontWeight: '500'
                  }}
                >
                  IFSC Code
                </Typography>
                <Typography variant="body1">
                  {loader ? 'Loading...' : bankData?.ifsc_code || '-'}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default BankInfo;
