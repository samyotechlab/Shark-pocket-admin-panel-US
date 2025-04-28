/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
// @mui
import { Stack, Button, Container, Typography, Box, Card, IconButton } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

import Iconify from '../../ui-component/iconify';
import AddGames from './AddGames';
import { getByPostApi, postApi } from 'service/api';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Switch from '@mui/material/Switch';
import ViewIcon from '@mui/icons-material/Visibility';
import { Link, useNavigate } from 'react-router-dom';
import ConfirmationModal from 'views/User/ConfirmationModal';
import { useCallback } from 'react';

// ----------------------------------------------------------------------

const Games = () => {
  const [openAdd, setOpenAdd] = useState(false);
  const [gameData, setGameData] = useState([]);
  const [propsData, setPropsData] = useState([]);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  const [message, setMessage] = useState('');
  const [dialog, setDialog] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(null);
  const [loader, setLoader] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = useNavigate();

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setPage(0);
  };

  const getAllGames = useCallback(async () => {
    setLoader(true);
    try {
      const payload = {
        user_id: localStorage.getItem('user_id'),
        page: page + 1,
        pageSize,
        search: searchQuery
      };
      const response = await getByPostApi('game/list', payload);
      console.log('response=======>', response);
      if (response && response.status === 200) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setGameData(response?.data?.data);
        setTotal(response?.data?.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoader(false);
    }
  }, [page, pageSize, searchQuery]);
  const deleteGame = async (data) => {
    setOpenConfirmation(true);
    setDialog('delete');
    setSelectedData(data);
    setMessage(`Are you sure you want to delete this ${data.title} game?`);
  };
  const handleViewUser = (data) => {
    navigate(`/dashboard/user/viewgame/${data._id}`, { state: '1' });
  };

  const statusUser = async (data, status) => {
    const propsData = { data, status };
    setOpenConfirmation(true);
    setDialog('status');
    setSelectedData(propsData);
    if (data.status === 1) {
      setMessage(`Do You really want to launch this ${data.title}`);
    } else if (data.status === 3) {
      setMessage(`Do You really want to Stop this ${data.title}`);
    }
  };

  const handleConfirm = async () => {
    if (dialog === 'status') {
      const response = await postApi('game/status', { status: selectedData.status, _id: selectedData.data._id });
      console.log('response', response);
      if (response.data) {
        getAllGames();
      }
    } else {
      const response = postApi('game/delete', { id: localStorage.getItem('id'), _id: selectedData._id });
      getAllGames();
    }
    setOpenConfirmation(false);
  };

  useEffect(() => {
    getAllGames();
  }, [getAllGames]);
  const columns = [
    {
      field: '#',
      headerName: 'S.no',
      cellClassName: 'name-column--cell--capitalize',
      flex: 0.2,

      valueGetter: (params) => {
        const index = gameData?.indexOf(params?.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'title',
      headerName: 'Title',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize',
      renderCell: (params) => <Typography onClick={() => handleViewUser(params.row)}>{params.value}</Typography>
    },
    {
      field: 'description',
      headerName: 'Description',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'winning_cost',
      headerName: 'Winning Cost',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'frequency',
      headerName: 'Game Type',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'start_date',
      headerName: 'Start Date',
      flex: 1
    },
    {
      field: 'end_date',
      headerName: 'End Date',
      flex: 1
    },
    {
      field: 'imageUrl',
      headerName: 'Image',
      flex: 1,
      renderCell: (params) => (
        <img
          src={params.value}
          alt="Game"
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '5px'
          }}
        />
      )
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => (
        <Button
          style={{
            backgroundColor: params.value === 1 ? 'Gold' : params.value === 3 ? 'green' : 'red',
            color: params.value === 1 ? 'Black' : params.value === 3 ? 'white' : 'white'
          }}
        >
          {params.value === 1 ? 'Draft' : params.value === 3 ? 'Launched' : 'Expired'}
        </Button>
      )
    },
    {
      field: 'action',
      headerName: 'Action',
      flex: 1,

      renderCell: (params) => (
        <div style={{ minWidth: 'auto', maxWidth: 'auto' }}>
          {params?.row.status === 1 || params?.row.status === 3 ? (
            <>
              <IconButton title="Edit" color="primary" onClick={() => handleGameEdit(params.row)}>
                <EditIcon />
              </IconButton>
              {params?.row.status !== 3 && (
                <IconButton title="Delete" color="error" onClick={() => deleteGame(params?.row)}>
                  <DeleteIcon />
                </IconButton>
              )}
            </>
          ) : (
            ''
          )}

          <IconButton title="View" color="info" onClick={() => handleViewUser(params.row)}>
            <ViewIcon />
          </IconButton>
          <IconButton color="error">
            {params?.row.status === 1 ? (
              <Switch title="Deactive" checked={false} size="small" onClick={() => statusUser(params?.row, 3)} />
            ) : params?.row.status === 3 ? (
              <Switch title="Active" color="secondary" checked={true} size="small" onClick={() => statusUser(params?.row, 1)} />
            ) : (
              ''
            )}
          </IconButton>
        </div>
      )
    }
  ];

  const handleOpenAdd = () => {
    setPropsData(null);
    setOpenAdd(true);
  };

  const handleCloseAdd = () => setOpenAdd(false);

  const handleGameEdit = (data) => {
    setPropsData(data);
    setOpenAdd(true);
  };

  return (
    <>
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={() => handleConfirm()} />
      <AddGames open={openAdd} handleClose={handleCloseAdd} data={propsData} getGameData={getAllGames} />
      {/* <EditGames open={openEdit} handleClose={handleCloseEdit} data={propsData} getGameData={getAllGames} /> */}
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">Games</Typography>

          <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}>
            <Button variant="contained" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpenAdd}>
              Add Games
            </Button>
            <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
              <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
                Dashboard
              </Link>
              /
              <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
                Games
              </Link>
            </Stack>
          </Stack>
        </Stack>
        <TableStyle>
          <Box display="flex" justifyContent="center" alignItems="center">
            <Card style={{ height: 'auto', width: '100%', maxWidth: '1150px', paddingTop: '15px' }}>
              <Box
                style={{
                  overflow: 'auto',
                  width: '100%'
                }}
              >
                <DataGrid
                  rows={gameData}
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
                        value: searchQuery,
                        onChange: (event) => handleSearchChange(event.target.value)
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
              </Box>
            </Card>
          </Box>
        </TableStyle>
      </Container>
    </>
  );
};

export default Games;
