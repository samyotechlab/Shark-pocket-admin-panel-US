import { Button, Card, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';
import { useParams } from 'react-router-dom';

const LeaderBoard = () => {
  const [leaderBoardData, setLeaderBoardData] = useState([]);
  const [loader, setLoader] = useState(false);
  const { _id } = useParams();

  const getAllLeaderBoard = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('game_score/byGame', { userId: localStorage.getItem('user_id'), game_id: _id });
      console.log('response=====>', response);
      if (response && response.status === 200) {
        setLeaderBoardData(response?.data?.data);
      }
      setLoader(false);
    } catch (err) {
      console.log('errror', err);
    }
  };
  useEffect(() => {
    getAllLeaderBoard();
  }, []);
  const columns = [
    {
      field: '#',
      headerName: 'S.No',
      cellClassName: 'name-column--cell--capitalize',

      flex: 0.5,
      valueGetter: (params) => {
        const index = leaderBoardData?.indexOf(params.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'userName',
      headerName: 'User',
      flex: 1
    },
    {
      field: 'ticketTitle',
      headerName: 'Ticket',
      flex: 1
    },
    {
      field: 'wrong_selection',
      headerName: 'Scores',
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
    },
    {
      field: 'created_at',
      headerName: 'Date',
      flex: 1
    }
  ];
  return (
    <>
      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Deposite Wallet</Typography>
      </Stack>
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
            <DataGrid
              rows={leaderBoardData ?? []}
              columns={columns}
              loading={loader}
              getRowId={(row) => row._id}
              slots={{ toolbar: GridToolbar }}
              slotProps={{ toolbar: { showQuickFilter: true } }}
              rowHeight={180}
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default LeaderBoard;
