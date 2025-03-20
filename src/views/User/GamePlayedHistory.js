import { Card, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';

const GamePlayedHistory = () => {
  const [gamePlayedHistory, setGamePlayedHistory] = useState([]);
  const [loader, setLoader] = useState(false);
  const [total, setTotal] = useState(null);
  const { _id } = useParams();

  const getAllGamePlayedHistory = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi(`game_score/by_user_id`, { userId: localStorage.getItem('user_id'), user_id: _id });
      console.log('response', response);
      if (response && response.status === 200) {
        setGamePlayedHistory(response?.data?.data);
      }
      setLoader(false);
    } catch (error) {
      console.log('Error', error);
    }
  };

  useEffect(() => {
    getAllGamePlayedHistory();
  }, []);

  const column = [
    {
      field: '#',
      headerName: 'S.No',
      cellClassName: 'name-column--cell--capitalize',

      flex: 0.5,
      valueGetter: (params) => {
        const index = gamePlayedHistory?.indexOf(params.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'gameTitle',
      headerName: 'Game',
      flex: 1
    },
    {
      field: 'ticketTitle',
      headerName: 'Ticket Title',
      flex: 1
    },
    {
      field: 'ticketPrice',
      headerName: 'Ticket Price',
      flex: 1
    },
    {
      field: 'entries',
      headerName: 'Scores',
      flex: 1.5,
      renderCell: (params) => {
        const wrongSelection = params.row?.wrong_selection_score || {};
        const bonus_point_score = params.row?.bonus_point_score?.bonusPoints || {};
        const primeNumber = params.row?.prime_number || {};
        const doubleDigit = params.row?.double_digit || {};
        const tripleDigit = params.row?.triple_digit || {};
        const quadruple_digit = params.row?.quadruple_digit || {};
        const super_number = params?.row?.super_number?.score || {};
        console.log('params---->', params)

        return (
          <div>
            <p>
              <b>Wrong Selection</b>: {wrongSelection || 0}
              <br />
              <b>Bonus Point</b>: {bonus_point_score || 0}
              <br />
              <b>Prime Number</b>: {primeNumber?.score || 0}
              <br />
              <b>Double Digits</b>: {doubleDigit?.score || 0}
              <br />
              <b>Triple Digits</b>: {tripleDigit?.score || 0}
              <br />
              <b>Quadraple Digits</b>: {quadruple_digit?.score || 0}
              <br />
              <b>Super Number</b>: {super_number || 0}
              <br />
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
        <Typography variant="h4">Game Played History</Typography>
        <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}></Stack>
      </Stack>
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
            <DataGrid
              rows={gamePlayedHistory ?? []}
              columns={column}
              getRowId={(row) => row._id}
              slots={{ toolbar: GridToolbar }}
              slotProps={{ toolbar: { showQuickFilter: true } }}
              loading={loader}
              rowCount={total}
              rowHeight={180}
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default GamePlayedHistory;
