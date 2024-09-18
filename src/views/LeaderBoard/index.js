/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Card, Box } from '@mui/material';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import Iconify from '../../ui-component/iconify';
import AddPolicy from './AddPolicy';
import { getByPostApi } from 'service/api';
import TableStyle from '../../ui-component/TableStyle';
import { Link } from 'react-router-dom';

// ----------------------------------------------------------------------

const LeaderBoard = () => {
  const [openAdd, setOpenAdd] = useState(false);
  const [loader, setLoader] = useState(false);
  const [leaderData, setLeaderData] = useState([]);
  const [total, setTotal] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const getAllLeaderBoard = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('game_score/list', { user_id: localStorage.getItem('user_id') });
      console.log('response', response);
      if (response && response.status === 200) {
        setLeaderData(response?.data?.data || []);
        setTotal(response?.data?.totalRecords || 0);
      }
    } catch (error) {
      console.error('Error fetching leaderboard data:', error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getAllLeaderBoard();
  }, [page, pageSize]);

  const columns = [
    {
      field: 'sno',
      headerName: 'S.No',
      flex: 0.2,
      valueGetter: (params) => {
        const index = leaderData?.indexOf(params?.row) + 1;
        return index < 10 ? `0${index}` : index;
      }
    },
    {
      field: 'userName',
      headerName: 'User Name',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },
    {
      field: 'gameTitle',
      headerName: 'Game',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'ticketTitle',
      headerName: 'Tickets',
      flex: 1
    },
    {
      field: 'created_at',
      headerName: 'Date',
      flex: 1
    },
    {
      field: 'wrong_selection_score',
      headerName: 'Score Details',
      flex: 1,
      renderCell: (params) => {
        const wrongSelection = params.row?.wrong_selection_score || [];
        const primeNumber = params.row?.prime_number || [];
        const superNumber = params.row?.super_number || [];
        const bonus_point_score = params.row?.bonus_point_score || [];
        const doubleDigit = params.row?.double_digit || [];
        const tripleDigit = params.row?.triple_digit || [];
        const quadruple_digit = params.row?.quadruple_digit || [];

        return (
          <div>
            <p>
              <b>Wrong Selection</b>: {wrongSelection || 0}
              <b>Prime Number</b>: {primeNumber.score || 0}
              <br />
              <b>Super Number</b>: {superNumber.score || 0}
              <br />
              <b>Bonus Points</b>: {bonus_point_score.bonusPoints || 0}
              <br />
              <b>Super Points</b>: {bonus_point_score.superPoints || 0}
              <br />
              <b>Double Digits</b>: {doubleDigit.score || 0}
              <br />
              <b>Triple Digits</b>: {tripleDigit.score || 0}
              <br />
              <b>Quadraple Digits</b>: {quadruple_digit.score || 0}
              <br />
              <b>Total Points</b>: <b>{params.row?.score || 0}</b>
            </p>
          </div>
        );
      }
    }
  ];

  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => setOpenAdd(false);

  return (
    <>
      <AddPolicy open={openAdd} handleClose={handleCloseAdd} />
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent="space-between">
          <Typography variant="h4">Leader Board</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
            <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
              Dashboard
            </Link>
            /
            <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
              LeaderBoard
            </Link>
          </Stack>
        </Stack>
        <TableStyle>
          <Box width="100%">
            <Card style={{ height: 600, paddingTop: 15 }}>
              <DataGrid
                rows={leaderData}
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
                rowHeight={180}
              />
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default LeaderBoard;
