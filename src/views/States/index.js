/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Card, Box, Switch, IconButton } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { getApi, getByPostApi, postApi } from 'service/api';
import ConfirmationModal from 'views/User/ConfirmationModal';
import { Link } from 'react-router-dom';

// ----------------------------------------------------------------------
const States = () => {
  const [loader, setLoader] = useState(false);
  const [states, setStates] = useState([]);
  const [total, setTotal] = useState(null);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');
  const [propsData, setPropsData] = useState({});
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const getStates = async () => {
    setLoader(true);
    try {
      const response = await getApi('state/list', { user_id: localStorage.getItem('user_id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setStates(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getStates();
  }, [page, pageSize]);

  const statusUser = async (data, status) => {
    console.log('row dataaaaaa----->', data);
    const Data = { data, status };
    setOpenConfirmation(true);
    setPropsData(Data);
    setMessage('Do you really want to change the status of state');
  };

  // console.log("propsData", propsData);

  const handleConfirm = async () => {
    console.log('propsData dataaaaaa----->', propsData);

    const response = await postApi('state/status', { status: propsData.status, _id: propsData.data._id, state: propsData?.data?.name });
    if (response.data) {
      getStates();
    }
    setOpenConfirmation(false);
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.5,
      valueGetter: (params) => {
        const index = states?.indexOf(params?.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'name',
      headerName: 'States',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },
    {
      field: 'latitude',
      headerName: 'Latitude',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'longitude',
      headerName: 'Longitude',
      flex: 1
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params) => (
        <Button style={{ backgroundColor: params.value === 0 ? 'red' : 'green', color: 'white' }}>
          {params.value === 0 ? 'Deacivated' : 'Activated'}
        </Button>
      )
    },
    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      renderCell: (params) => (
        <IconButton color="error">
          {params?.row.status === 0 ? (
            <Switch title="Deactive" checked={false} size="small" onClick={() => statusUser(params?.row, 1)} />
          ) : (
            <Switch title="Active" color="secondary" checked={true} size="small" onClick={() => statusUser(params?.row, 0)} />
          )}
        </IconButton>
      )
    }
  ];
  return (
    <>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} />
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">States Lists</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
            <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
              Dashboard
            </Link>
            /
            <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
              States
            </Link>
          </Stack>
        </Stack>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '600px', paddingTop: '15px' }}>
              <DataGrid
                rows={states}
                columns={columns}
                getRowId={(row) => row._id}
                slots={{ toolbar: GridToolbar }}
                slotProps={{ toolbar: { showQuickFilter: true } }}
                loading={loader}
                rowCount={total}
                onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
                onPageChange={(newPage) => setPage(newPage)}
                initialState={{
                  pagination: {
                    paginationModel: {
                      pageSize: pageSize
                    }
                  }
                }}
                pageSizeOptions={[pageSize]}
                pageSize={pageSize}
                pagination
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default States;
