/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Card, Box } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

import Iconify from '../../ui-component/iconify';
import AddCalls from './Addcalls';
// ----------------------------------------------------------------------

const callData = [
  {
    id: 1,
    subject: 'Task Testing',
    status: 'In progress',
    startDate: '08/01/2024',
    duration: '30 min',
    relatedTo: 'petter england',
    assignedUser: 'active user'
  }
];
const Reports = () => {
  const [openAdd, setOpenAdd] = useState(false);
  const [loader, setLoader] = useState(false);

  const getReports = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('reports/list', { user_id: localStorage.getItem('user_id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setWithDrawRequest(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {}, []);
  const columns = [
    {
      field: 's.no',
      headerName: 'S.no',
      flex: 0.5,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },

    {
      field: 'title',
      headerName: 'Title',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },

    {
      field: 'description',
      headerName: 'Description',
      flex: 1
    },

    {
      field: 'view',
      headerName: 'View',
      flex: 1
    }
  ];
  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => setOpenAdd(false);
  return (
    <>
      <AddCalls open={openAdd} handleClose={handleCloseAdd} />
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">Calls Lists</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}>
            <Button variant="contained" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpenAdd}>
              New Call
            </Button>
          </Stack>
        </Stack>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '600px', paddingTop: '15px' }}>
              <DataGrid
                rows={callData}
                columns={columns}
                getRowId={(row) => row.id}
                slots={{ toolbar: GridToolbar }}
                slotProps={{ toolbar: { showQuickFilter: true } }}
                loading={loader}
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default Reports;
