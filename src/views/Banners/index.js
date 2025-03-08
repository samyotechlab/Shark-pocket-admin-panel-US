/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Card, Box, IconButton } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

import Iconify from '../../ui-component/iconify';
import AddBanner from './AddBanner';
import { getByPostApi } from 'service/api';
import { toast } from 'react-toastify';
import { getApi } from 'service/api';
import DeleteIcon from '@mui/icons-material/Delete';
import { postApi } from 'service/api';
import { Link } from 'react-router-dom';

// ----------------------------------------------------------------------
const Banners = () => {
  const [openAdd, setOpenAdd] = useState(false);
  const [loader, setLoader] = useState(false);
  const [banner, setBanner] = useState([]);
  const [total, setTotal] = useState(null);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const getBanners = async () => {
    setLoader(true);
    try {
      const response = await getApi('banner/list', { id: localStorage.getItem('id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setBanner(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };
  useEffect(() => {
    getBanners();
  }, []);

  const handleDeleteBanner = async (data) => {
    const userConfirmed = window.confirm(`Are you sure you want to delete this Banner ?`);
    if (userConfirmed) {
      const response = await postApi('banner/delete', { user_id: localStorage.getItem('user_id'), _id: data._id });
      getBanners();
    }
  };
  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 1,
      valueGetter: (params) => {
        const index = banner?.indexOf(params?.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'bannerUrl',
      headerName: 'Banners',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <a href={params.value} target="_blank" rel="noopener noreferrer">
          <img src={params.value} alt={'Not available'} style={{ width: '50px', height: '50px' }} />
        </a>
      )
    },
    {
      field: 'isClickable',
      headerName: 'Is Clickable',
      cellClassName: 'name-column--cell--capitalize',
      flex: 1,
      renderCell: (params) => (
        <div>{params.value ? 'Yes' : 'No'}</div>
      )
    
    },
    {
      field: 'sourceUrl',
      headerName: 'Source Url',
      flex: 1,
      renderCell: (params) => (
        <div>{params.value}</div>
      )
    
    },

    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      renderCell: (params) => (
        <div>
          <IconButton color="info" onClick={() => handleDeleteBanner(params.row)}>
            <DeleteIcon />
          </IconButton>
        </div>
      )
    }
  ];

  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => setOpenAdd(false);
  return (
    <>
      <AddBanner open={openAdd} handleClose={handleCloseAdd} getBanners={getBanners} />
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">Banners</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}>
            <Button variant="contained" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpenAdd}>
              Add Banners
            </Button>
            <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
              <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
                Dashboard
              </Link>
              /
              <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
                Banners
              </Link>
            </Stack>
          </Stack>
        </Stack>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '600px', paddingTop: '15px' }}>
              <DataGrid
                rows={banner}
                columns={columns}
                loading={loader}
                getRowId={(row) => row._id}
                slots={{ toolbar: GridToolbar }}
                slotProps={{ toolbar: { showQuickFilter: true } }}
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

export default Banners;
