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
import { useCallback } from 'react';

// ==============================|| DASHBOARD DEFAULT - TOTAL GROWTH BAR CHART ||============================== //

const ViewUserData = () => {
  const [userData, setUserData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const [page, setPage] = useState(0); // MUI uses 0-based index
  const [pageSize, setPageSize] = useState(10);
  const [searchText, setSearchText] = useState('');

  const getAllUser = useCallback(async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('userList', {
        Id: localStorage.getItem('id'),
        page: page + 1, // Convert to 1-based for API
        pageSize,
        search: searchText.trim()
      });
      if (response && response.status === 200) {
        setUserData(response?.data?.data || []);
        setTotal(response?.data?.totalRecords || 0);
      } else {
        setUserData([]);
        setTotal(0);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      setUserData([]);
      setTotal(0);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchText]);

  useEffect(() => {
    getAllUser();
  }, [getAllUser]);

  const handleSearch = (value) => {
    setSearchText(value);
    setPage(0); // Reset to first page on new search
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.2,
      valueGetter: (params) => page * pageSize + userData.indexOf(params.row) + 1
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
          <Typography>{params.row.gender === 'M' ? 'male' : 'female'}</Typography>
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
          {params.row.is_aadhar_verified === 0 ? (
            <ErrorIcon style={{ color: 'red', fontSize: 'large' }} />
          ) : (
            <CheckCircleIcon style={{ color: 'green', fontSize: 'large' }} />
          )}
          &nbsp; &nbsp;
          <Typography>{params.row.is_aadhar_verified === 0 ? 'Not-Verified' : 'verified'}</Typography>
        </>
      )
    }
  ];

  return (
    <>
      <Container>
        <TableStyle>
          <Box width="100%" >
            <Card 
            elevation={4}
            style={{ 
              height: '600px', paddingTop: '10px'
               }}>
              <DataGrid
                rows={userData}
                columns={columns}
                loading={loader}
                getRowId={(row) => row._id}
                paginationMode="server"
                slots={{ toolbar: GridToolbar }}
                slotProps={{
                  toolbar: {
                    showQuickFilter: true,
                    quickFilterProps: {
                      debounceMs: 500,
                      value: searchText,
                      onChange: (event) => handleSearch(event.target.value)
                    }
                  },
                  pagination: {
                    labelRowsPerPage: `Rows per page:${pageSize}`,
                    rowsPerPageOptions: [10, 20, 50],
                    page: page,
                    rowsPerPage: pageSize,
                    count: total,
                    onPageChange: (event, newPage) => {
                      console.log('Pagination page changed to:', newPage);
                      setPage(newPage);
                    },
                    onRowsPerPageChange: (event) => {
                      const newPageSize = Number(event.target.value);
                      console.log('Pagination page size changed to:', newPageSize);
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

ViewUserData.propTypes = {
  isLoading: PropTypes.bool
};

export default ViewUserData;
