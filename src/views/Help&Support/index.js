/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Card, Box, IconButton, Switch } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

import Iconify from '../../ui-component/iconify';
import AddDocuments from './AddDocuments';
import { getByPostApi, postApi } from 'service/api';
import CheckCircleIcon from '@mui/icons-material/Done';
import ErrorIcon from '@mui/icons-material/Clear';
import HourglassEmptyIcon from '@mui/icons-material/AccessTimeRounded';
import ConfirmationModal from 'views/User/ConfirmationModal';
import { Link } from 'react-router-dom';
import { useCallback } from 'react';

// ----------------------------------------------------------------------

const HelpSupport = () => {
  const [openAdd, setOpenAdd] = useState(false);
  const [loader, setLoader] = useState(false);
  const [helpSupportData, setHelpSupportData] = useState([]);
  const [total, setTotal] = useState(null);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [searchText, setSearchText] = useState('');
  const [propsData, setPropsData] = useState({});

  const getHelpAndSupport = useCallback(async () => {
    setLoader(true);
    try {
      const payload = {
        user_id: localStorage.getItem('user_id'),
        page: page + 1,
        limit: pageSize,
        search: searchText
      };
      const response = await getByPostApi('helpAndSupport_request/list', payload);
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setHelpSupportData(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchText]);

  useEffect(() => {
    getHelpAndSupport();
  }, [getHelpAndSupport]);

  const statusUser = async (data, status) => {
    const Data = { data, status };
    setOpenConfirmation(true);
    setPropsData(Data);
    setMessage('Do you really want to change the status of state');
  };
  const handleConfirm = async () => {
    const response = await postApi('helpAndSupport_request/status', { status: propsData?.status, _id: propsData?.data?._id });
    if (response.data) {
      getHelpAndSupport();
    }
    setOpenConfirmation(false);
  };
  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.2,
      valueGetter: (params) => page * pageSize + helpSupportData.indexOf(params.row) + 1
    },
    {
      field: 'user_name',
      headerName: 'User',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },
    {
      field: 'title',
      headerName: 'Title',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'description',
      headerName: 'Description',
      flex: 1
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params) => (
        <Typography>
          {params?.value === 0 ? (
            <HourglassEmptyIcon style={{ color: 'gold', fontSize: 'large' }} />
          ) : (
            <CheckCircleIcon style={{ color: 'green', fontSize: 'large' }} />
          )}
          &nbsp;
          {params?.value === 0 ? 'Requested' : 'Resolved'}
        </Typography>
      )
    },
    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      renderCell: (params) => (
        <IconButton color="error">
          {params?.row?.status === 0 ? (
            <Switch title="Deactive" checked={false} size="small" onClick={() => statusUser(params?.row, 1)} />
          ) : (
            <Switch title="Active" color="secondary" checked={true} size="small" onClick={() => statusUser(params?.row, 0)} />
          )}
        </IconButton>
      )
    }
  ];
  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => setOpenAdd(false);
  const handleSearchChange = (value) => {
    setSearchText(value);
    setPage(0);
  };
  return (
    <>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} />
      <AddDocuments open={openAdd} handleClose={handleCloseAdd} />
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">Help and Support</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
            <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
              Dashboard
            </Link>
            /
            <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
              Help and Support
            </Link>
          </Stack>
        </Stack>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '600px', paddingTop: '15px' }}>
              <DataGrid
                rows={helpSupportData || []}
                columns={columns}
                loading={loader}
                getRowId={(row) => row._id}
                slots={{ toolbar: GridToolbar }}
                slotProps={{
                  toolbar: {
                    showQuickFilter: true,
                    quickFilterProps: {
                      debounceMs: 500,
                      value: searchText,
                      onChange: (event) => handleSearchChange(event.target.value)
                    }
                  },
                  pagination: {
                    labelRowsPerPage: `Rows per page:${pageSize}`,
                    rowsPerPageOptions: [10, 20, 50],
                    page: page,
                    rowsPerPage: pageSize,
                    count: total,
                    onPageChange: (event, newPage) => {
                      setPage(newPage);
                    },
                    onRowsPerPageChange: (event) => {
                      const newPageSize = Number(event.target.value);
                      setPageSize(newPageSize);
                      setPage(0);
                    }
                  }
                }}
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default HelpSupport;
