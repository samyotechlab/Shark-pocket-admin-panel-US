import { Stack, Button, Card, IconButton, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import TableStyle from 'ui-component/TableStyle';
import AddGames from './AddGames';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Iconify from '../../ui-component/iconify';
import { getByPostApi, postApi } from 'service/api';
import AddTicket from './AddTicket';

import { useParams } from 'react-router-dom';

const Tickets = () => {
  const [openAdd, setOpenAdd] = useState(false);
  const [ticketData, setTicketData] = useState([]);
  const [propsData, setPropsData] = useState([]);
  const [loader, setLoader] = useState(false);
  const { _id } = useParams();

  const handleOpenAddTicketDetails = () => {
    setPropsData(null);
    setOpenAdd(true);
  };

  const handleCloseAddTicketDetails = () => setOpenAdd(false);

  const getAllTickets = async () => {
    setLoader(true);
    try {
      const response = await getByPostApi('ticket/list', { id: localStorage.getItem('id'), game_id: _id });

      if (response && response.status === 200) {
        setTicketData(response?.data?.data);
      }
      setLoader(false);
    } catch (err) {
      console.log('errror', err);
    }
  };

  const handleTicketEdit = (data) => {
    setPropsData(data);
    setOpenAdd(true);
  };

  useEffect(() => {
    getAllTickets();
  }, []);

  const deleteTicket = async (data) => {
    const deleteAccount = window.confirm(`Do you want to delete ${data.title} ticket ? `);
    if (deleteAccount) {
      const response = await postApi('ticket/delete', { _id: data._id, userId: localStorage.getItem('user_id') });
      getAllTickets();
    }
  };

  const ticketColumns = [
    {
      field: '#',
      headerName: '#',
      cellClassName: 'name-column--cell--capitalize',

      flex: 0.2,
      valueGetter: (params) => {
        const index = ticketData?.indexOf(params.row);
        return index + 1 < 10 ? `0${index + 1}` : index + 1;
      }
    },
    {
      field: 'title',
      headerName: 'Title',
      flex: 1,
      cellClassName: 'name-column--cell name-column--cell--capitalize'
    },

    {
      field: 'entries',
      headerName: 'Entries',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    
    {
      field: 'minimum_ticket_count',
      headerName: 'Minimum Purchase Count',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize'
    },
    {
      field: 'price',
      headerName: 'Price',
      flex: 1
    },
    {
      field: 'action',
      headerName: 'Action',
      flex: 1,
      cellClassName: 'name-column--cell--capitalize',
      renderCell: (params) => {
        return (
          <Box>
            <IconButton title="Edit" color="primary" onClick={() => handleTicketEdit(params.row)}>
              <EditIcon />
            </IconButton>
            <IconButton title="Delete" color="error" onClick={() => deleteTicket(params?.row)}>
              <DeleteIcon />
            </IconButton>
          </Box>
        );
      }
    }
  ];
  return (
    <>
      <AddTicket open={openAdd} handleClose={handleCloseAddTicketDetails} data={propsData} id={_id} getAllTickets={getAllTickets} />
      {/* <ConfirmationModal open={openConfirmation} setOpen={setOpenConfirmation} message={message} handleConfirm={handleConfirm} /> */}
      <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
        <Typography variant="h4">Tickets</Typography>
        <Stack direction="row" alignItems="center" justifyContent={'flex-end'} spacing={2}>
          <Button onClick={handleOpenAddTicketDetails} variant="contained" startIcon={<Iconify icon="eva:plus-fill" />}>
            Add Tickets
          </Button>
        </Stack>
      </Stack>
      <TableStyle>
        <Box width="100%">
          <Card style={{ height: '600px', paddingTop: '15px' }}>
            <DataGrid
              rows={ticketData ?? []}
              loading={loader}
              columns={ticketColumns}
              getRowId={(row) => row._id}
              slots={{ toolbar: GridToolbar }}
              slotProps={{ toolbar: { showQuickFilter: true } }}
            />
          </Card>
        </Box>
      </TableStyle>
    </>
  );
};
export default Tickets;
