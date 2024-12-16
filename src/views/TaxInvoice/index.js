/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Card, Box, IconButton } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { getApi, postApi } from 'service/api';

import { Link, useNavigate } from 'react-router-dom';
import ViewIcon from '@mui/icons-material/Visibility';

// ----------------------------------------------------------------------
const TaxInvoice = () => {
  const [loader, setLoader] = useState(false);
  const [invoice, setInvoice] = useState([]);
  const [total, setTotal] = useState(null);
  const navigate = useNavigate();

  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const getTaxInvoice = async () => {
    setLoader(true);
    try {
      const response = await getApi('taxInvoice/list', { id: localStorage.getItem('id') });
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setInvoice(response?.data?.data);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getTaxInvoice();
  }, [page, pageSize]);

  const handleDownload = async (data) => {
    const id = data.wallet_id;
    console.log('id', id);
    try {
      const response = await postApi(`download/${id}`);
      console.log('response', response);
      getTaxInvoice();
    } catch (error) {
      console.log('error', error);
    }
  };
  const handleViewUser = (data) => {
    navigate(`/dashboard/taxinvoice/invoice/app/${data._id}`, { state: '1' });
  };

  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.5,
      valueGetter: (params) => {
        const index = invoice?.indexOf(params?.row);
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
      field: 'transaction_id',
      headerName: 'Transaction Id',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'transaction_amount',
      headerName: 'Amount',
      flex: 1
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params) => <>{params.row.status === 0 ? 'Not Generate' : 'Generated'}</>
    },
    {
      field: 'generate_invoice',
      headerName: 'Action',
      flex: 1,
      renderCell: (params) => (
        <>
          {params.row.status === 1 ? (
            <Button variant="contained" color="primary" disabled={true} size="medium" onClick={() => handleDownload(params?.row)}>
              generate Invoice
            </Button>
          ) : (
            <>
              <Button variant="contained" color="primary" size="medium" onClick={() => handleDownload(params?.row)}>
                generate Invoice
              </Button>
            </>
          )}
        </>
      )
    },
    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <div>
          {params.row.status === 0 ? (
            <IconButton title="View" disabled={true} color="info" onClick={() => handleViewUser(params?.row)}>
              <ViewIcon />
            </IconButton>
          ) : (
            <IconButton title="View" color="info" onClick={() => handleViewUser(params?.row)}>
              <ViewIcon />
            </IconButton>
          )}
        </div>
      )
    }
  ];
  return (
    <>
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">Tax Invoice Lists</Typography>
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
                rows={invoice}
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

export default TaxInvoice;
