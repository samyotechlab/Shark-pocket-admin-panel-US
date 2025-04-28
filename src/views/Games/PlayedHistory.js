import { Button, Card, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
// import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { getByPostApi } from 'service/api';
import { useParams } from 'react-router-dom';
// import BonusPoint from 'views/GamesRule/BonusPoint';

const PlayedHistory = () => {
  const [playedHistoryData, setPlayedHistoryData] = useState([]);
  const [loader, setLoader] = useState(false);
  const { _id } = useParams();

  const getAllPlayedHistory = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('game_score/list', { userId: localStorage.getItem('user_id'), game_id: _id });
      if (response && response.status === 200) {
        console.log('response', response?.data?.data);
        setPlayedHistoryData(response?.data?.data);
      }
      setLoader(false);
    } catch (err) {
      console.log('errror', err);
    }
  };
  useEffect(() => {
    getAllPlayedHistory();
  }, []);
  const columns = [
    {
      field: '#',
      headerName: 'S.No',
      cellClassName: 'name-column--cell--capitalize',

      flex: 0.2,
      valueGetter: (params) => {
        const index = playedHistoryData?.indexOf(params.row);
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
        const wrongSelection = params.row?.wrong_selection_score || 0;
        const bonusPoint = params?.row?.bonus_point_score?.bonusPoints || 0;
        const primeNumber = params?.row?.prime_number || 0;
        const doubleDigit = params?.row?.double_digit || 0;
        const tripleDigit = params?.row?.triple_digit || 0;
        const quadrupleDigit = params?.row?.quadruple_digit || 0;
        const superNumber = params?.row?.super_number?.score || 0;

        return (
          <div>
            <p>
              <b>Wrong Selection</b>: {wrongSelection?.toFixed(2) || 0}
              <br />
              <b>Bonus Points</b>: {bonusPoint?.toFixed(2) || 0}
              <br />
              <b>Super Number</b>: {superNumber?.toFixed(2) || 0}
              <br />
              <b>Prime Number</b>: {primeNumber?.score?.toFixed(2) || 0}
              <br />
              <b>Double Digits</b>: {doubleDigit?.score?.toFixed(2) || 0}
              <br />
              <b>Triple Digits</b>: {tripleDigit?.score?.toFixed(2) || 0}
              <br />
              <b>Quadraple Digit</b>: {quadrupleDigit?.score?.toFixed(2) || 0}
              <br />
              <b>Total Points</b>: <b>{params?.row?.score?.toFixed(2) || 0}</b>
            </p>
          </div>
        );
      }
    }
  ];
  return (
    <>
      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Played History</Typography>
      </Stack>
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
            <DataGrid
              rows={playedHistoryData ?? []}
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
export default PlayedHistory;
