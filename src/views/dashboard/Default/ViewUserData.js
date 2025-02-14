import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Card, Grid, MenuItem, TextField, Typography, Container } from '@mui/material';
// chart data
import { Box, Stack } from '@mui/system';
import TableStyle from 'ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { getByPostApi } from 'service/api';
import CheckCircleIcon from '@mui/icons-material/Done';
import ErrorIcon from '@mui/icons-material/Clear';

// ==============================|| DASHBOARD DEFAULT - TOTAL GROWTH BAR CHART ||============================== //

const ViewUserData = () => {
  const [userData, setUserData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const getAllUser = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('userList', { user_id: localStorage.getItem('user_id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setUserData(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getAllUser();
  }, []);
  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.2,
      valueGetter: (params) => {
        const index = userData?.indexOf(params?.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },
    {
      field: 'mobile',
      headerName: 'Phone Number',
      flex: 1
    },
    {
      field: 'gender',
      headerName: 'Gender',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <>
          <Typography>{params.row.gender === "M" ? 'male' : 'female'}</Typography>
        </>
      )
    },
    {
      field: 'is_verified',
      headerName: 'Status',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <>
          {params.row.is_verified === 0 ? (
            <ErrorIcon style={{ color: 'red', fontSize: 'large' }} />
          ) : (
            <CheckCircleIcon style={{ color: 'green', fontSize: 'large' }} />
          )}
          &nbsp; &nbsp;
          <Typography>{params.row.is_verified === 0 ? 'Not-Verified' : 'verified'}</Typography>
        </>
      )
    }
  ];

  return (
    <>
      <Container>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: '600px', paddingTop: '15px' }}>
              <DataGrid
                rows={userData ?? []}
                columns={columns}
                loading={loader}
                getRowId={(row) => row._id}
                slots={{ toolbar: GridToolbar }}
                slotProps={{ toolbar: { showQuickFilter: true } }}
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
                rowCount={total}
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

ViewUserData.propTypes = {
  isLoading: PropTypes.bool
};

export default ViewUserData;
