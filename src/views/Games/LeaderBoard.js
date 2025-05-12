import { Button, Card, IconButton, Switch, Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import Iconify from 'ui-component/iconify';
import TableStyle from 'ui-component/TableStyle';
import { getApi, getByPostApi, postApi } from 'service/api';
import { useParams } from 'react-router-dom';
import AddWinningAmount from './AddWinningAmount';
import ConfirmationModal from 'views/User/ConfirmationModal';
import RangeModal from './RangeModal';
import { useCallback } from 'react';

const LeaderBoard = ({ gameStatus }) => {
  const [leaderBoardData, setLeaderBoardData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [propsData, setPropsData] = useState({});
  const [addWinning, setAddWinning] = useState(false);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');
  const [disabledRows, setDisabledRows] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [range, setRange] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const { _id } = useParams();

  const getAllLeaderBoard = useCallback(async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('game_score/byGame', { 
        userId: localStorage.getItem('user_id'),
         game_id: _id ,
         page: page + 1,
         pageSize,
         search: searchText.trim()
        });
      if (response && response.status === 200) {
        setLeaderBoardData(response?.data?.data);
        setTotalUsers(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching Played History data:', error);
      setLeaderBoardData([]);
      setTotalUsers(0);
    }finally{
      setLoader(false);
    }
  },[page, pageSize, searchText])
  useEffect(() => {
    getAllLeaderBoard();
  }, [getAllLeaderBoard]);

  const handleSearch = (value) => {
    setSearchText(value);
    setPage(0);
  };

  const fetchWinningRange = async (id) => {
    try {
      const response = await getApi(`api/userWinningRange/${id}`);
      console.log('response', response?.data);
      setRange(response?.data?.ranges);
    } catch (err) {
      console.log('error', err);
    }
  };
  useEffect(() => {
    if (_id) {
      fetchWinningRange(_id);
    }
  }, [_id]);

  const handleOpen = (data) => {
    setPropsData(data);
    setAddWinning(true);
    setDisabledRows((prev) => ({
      ...prev,
      [data._id]: true
    }));
  };

  const statusUser = async (data, isChecked) => {
    setOpenConfirmation(true);
    setPropsData({ ...data, is_displayed: isChecked ? 1 : 0 });
    setMessage('Do you really want to change the status of state');
  };

  const handleConfirm = async () => {
    const id = propsData._id;
    const data = { is_displayed: propsData.is_displayed };
    const response = await postApi(`winningsAmount/${id}`, data);
    if (response.data) {
      getAllLeaderBoard();
    }
    setOpenConfirmation(false);
  };
  const columns = [
    {
      field: '#',
      headerName: 'S.No',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.5,
      valueGetter: (params) => page * pageSize + leaderBoardData.indexOf(params.row) + 1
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
        return (
          <div>
            <p>
              <b>Total Score</b>:
              <br />
              <b>{params.row?.score || 0}</b>
            </p>
          </div>
        );
      }
    },
    {
      field: 'created_at',
      headerName: 'Date',
      flex: 1
    },
    {
      field: 'winning_amount',
      headerName: 'Winning Amount',
      flex: 1
    },

  ];
  const handleClose = () => setAddWinning(false);
  return (
    <>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={() => handleConfirm()} />
      <AddWinningAmount
        open={addWinning}
        handleClose={handleClose}
        data={propsData}
        sendNotificationValue="true"
        getAllLeaderBoard={getAllLeaderBoard}
      />
      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Leader Board</Typography>
        <Button variant="contained" onClick={() => setModalOpen(true)} disabled={gameStatus !== 2}>
          Select Wining Range
        </Button>
      </Stack>
      <div>
        <RangeModal
          open={modalOpen}
          handleClose={() => setModalOpen(false)}
          totalUsers={totalUsers}
          apiRanges={range}
          game_id={_id}
          getAllLeaderBoard={getAllLeaderBoard}
        />
      </div>
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
            <DataGrid
              rows={leaderBoardData ?? []}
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
                    onChange: (event) => handleSearch(event.target.value)
                  }
                },
                pagination: {
                  labelRowsPerPage: `Rows per page:${pageSize}`,
                  rowsPerPageOptions: [10, 20, 50,100],
                  page: page,
                  rowsPerPage: pageSize,
                  count: totalUsers,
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
              paginationMode="server"
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default LeaderBoard;
