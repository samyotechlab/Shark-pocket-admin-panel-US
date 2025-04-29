/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import { Stack, Button, Container, Typography, Box, Card, IconButton, Menu, MenuItem, Chip } from '@mui/material';
import TableStyle from '../../ui-component/TableStyle';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import Iconify from '../../ui-component/iconify';
import AddGames from './AddGames';
import { getByPostApi, postApi } from 'service/api';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Switch from '@mui/material/Switch';
import ViewIcon from '@mui/icons-material/Visibility';
import MoreVertIcon from '@mui/icons-material/MoreVert';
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
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const navigate = useNavigate();

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setPage(0);
  };

  const handleMenuOpen = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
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
      if (response.data) {
        getAllGames();
      }
    } else {
      await postApi('game/delete', { id: localStorage.getItem('id'), _id: selectedData._id });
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
      valueGetter: (params) => page * pageSize + gameData.indexOf(params.row) + 1
    },
    {
      field: 'title',
      headerName: 'Title',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize',
      renderCell: (params) => (
        <Stack direction="column" spacing={0.8}>
          <Typography onClick={() => handleViewUser(params.row)}>{params.value}</Typography>
          <Chip
            label={params.row.status === 1 ? 'Draft' : params.row.status === 3 ? 'Launched' : 'Expired'}
            size="small"
            sx={{
              mt: 2,
              backgroundColor:
                params.row.status === 1
                  ? '#FFF3E0' // Warm amber for Draft
                  : params.row.status === 3
                  ? '#E8F5E9' // Light green for Launched
                  : '#FFEBEE', // Soft red for Expired
              color:
                params.row.status === 1
                  ? '#E65100' // Dark amber text
                  : params.row.status === 3
                  ? '#2E7D32' // Dark green text
                  : '#C62828', // Dark red text
              borderRadius: '12px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              fontWeight: 300,
              fontSize: '0.6rem',
              // padding: '2px 3px',
              height: '12px',
          
            }}
          />
        </Stack>
      )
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
      flex: 0.6,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'frequency',
      headerName: 'Game Type',
      flex: 0.6,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'minmum_ticket_count',
      headerName: 'Min Count',
      flex: 0.6,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'ticketPurchased',
      headerName: 'Ticket Purchased',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'start_date',
      headerName: 'Start Date',
      flex: 0.8
    },
    {
      field: 'end_date',
      headerName: 'End Date',
      flex: 0.8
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
      field: 'action',
      headerName: 'Action',
      flex: 0.5,
      renderCell: (params) => (
        <>
          <IconButton onClick={(event) => handleMenuOpen(event, params.row)}>
            <MoreVertIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl) && selectedRow?._id === params.row._id} onClose={handleMenuClose}>
            {(params.row.status === 1 || params.row.status === 3) && (
              <MenuItem
                onClick={() => {
                  handleGameEdit(params.row);
                  handleMenuClose();
                }}
              >
                <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit
              </MenuItem>
            )}
            {params.row.status === 1 && (
              <MenuItem
                onClick={() => {
                  deleteGame(params.row);
                  handleMenuClose();
                }}
              >
                <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
              </MenuItem>
            )}
            <MenuItem
              onClick={() => {
                handleViewUser(params.row);
                handleMenuClose();
              }}
            >
              <ViewIcon fontSize="small" sx={{ mr: 1 }} /> View
            </MenuItem>
            {(params.row.status === 1 || params.row.status === 3) && (
              <MenuItem
                onClick={() => {
                  statusUser(params.row, params.row.status === 1 ? 3 : 1);
                  handleMenuClose();
                }}
              >
                <Switch checked={params.row.status === 3} size="small" sx={{ mr: 1 }} />
                {params.row.status === 1 ? 'Launch' : 'Stop'}
              </MenuItem>
            )}
          </Menu>
        </>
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
      <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} />
      <AddGames open={openAdd} handleClose={handleCloseAdd} data={propsData} getGameData={getAllGames} />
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
            <Card style={{ height: 'auto', width: '100%', paddingTop: '15px' }}>
              <Box style={{ overflow: 'auto', width: '100%' }}>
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
                        setPage(newPage);
                      },
                      onRowsPerPageChange: (event) => {
                        const newPageSize = Number(event.target.value);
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
