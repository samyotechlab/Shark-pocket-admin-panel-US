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

  const getAllLeaderBoard = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('game_score/list', { user_id: localStorage.getItem('user_id') });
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
  }, []);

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
      field: 'wrong_selection',
      headerName: 'Score Details',
      flex: 1,
      renderCell: (params) => {
        const wrongSelection = params.row?.wrong_selection || {};
        const primeNumber = params.row?.prime_number || {};
        const singleDigit = params.row?.single_digit || {};
        const doubleDigit = params.row?.double_digit || {};
        const tripleDigit = params.row?.triple_digit || {};
        const pairFirstNumber = params.row?.pair_first_number || {};
        const pairSecondNumber = params.row?.pair_second_number || {};

        return (
          <div>
            <p>
              <b>Wrong Selection</b>: {wrongSelection.score || 0}
              <br />
              <b>Prime Number</b>: {primeNumber.score || 0}
              <br />
              <b>Single Digit</b>: {singleDigit.score || 0}
              <br />
              <b>Double Digits</b>: {doubleDigit.score || 0}
              <br />
              <b>Triple Digits</b>: {tripleDigit.score || 0}
              <br />
              <b>Pair First</b>: {pairFirstNumber.score || 0}
              <br />
              <b>Pair Second</b>: {pairSecondNumber.score || 0}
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
                pagination
                pageSizeOptions={[5, 10, 20]}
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
