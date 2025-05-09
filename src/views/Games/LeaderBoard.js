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

const LeaderBoard = ({ gameStatus }) => {
  const [leaderBoardData, setLeaderBoardData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [propsData, setPropsData] = useState({});
  const [addWinning, setAddWinning] = useState(false);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [message, setMessage] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [disabledRows, setDisabledRows] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [range, setRange] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const { _id } = useParams();

  const getAllLeaderBoard = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('game_score/byGame', { userId: localStorage.getItem('user_id'), game_id: _id });
      if (response && response.status === 200) {
        setLeaderBoardData(response?.data?.data);
        setTotalUsers(response?.data?.totalRecords);
      }
      setLoader(false);
    } catch (err) {
      console.log('errror', err);
    }
  };
  useEffect(() => {
    getAllLeaderBoard();
  }, [pageSize, page]);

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
    {
      field: 'winningamount',
      headerName: 'Add Wining Amount',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <>
          {params?.row?.winning_amount ? (
            <Button variant="contained" color="primary" disabled={true} size="small">
              + Add
            </Button>
          ) : (
            <Button variant="contained" color="primary" size="small" onClick={() => handleOpen(params?.row)}>
              + Add
            </Button>
          )}
        </>
      )
    },
    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      renderCell: (params) => (
        <IconButton color="error">
          {params?.row?.winning_amount ? (
            params?.row?.is_displayed === 1 ? (
              <Switch
                title="Active"
                color="secondary"
                checked={true}
                size="small"
                onClick={(e) => statusUser(params?.row, e.target.checked)}
              />
            ) : (
              <Switch title="Deactive" checked={false} size="small" onClick={(e) => statusUser(params?.row, e.target.checked)} />
            )
          ) : (
            <Switch title="Disabled" disabled={true} size="small" />
          )}
        </IconButton>
      )
    }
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
              pageSize={pageSize}
              pagination
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default LeaderBoard;
