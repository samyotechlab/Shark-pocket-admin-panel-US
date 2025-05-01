import { Box, Button, Card, CardContent, IconButton, Typography } from '@mui/material';
import React, { useState } from 'react';
import TableStyle from 'ui-component/TableStyle';
import GameInfoDialogForm from './GameInfoDialogForm';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useEffect } from 'react';
import { deleteApi, getApi } from 'service/api';

const GameInfoController = ({ _id }) => {
  const [open, setOpen] = useState(false);
  const [gameInfoList, setGameInfoList] = useState([]);
  const [editData, setEditData] = useState({});
  const handleEdit = (info) => {
    console.log('Edit:', info);
    setEditData(info);
    setOpen(true);
    // pass info to dialog if needed
  };

  const handleDelete = async (id) => {
    const response = await deleteApi(`deleteGameInfo/${_id}/${id}`);
    if (response.status == 200 || response.status == 201) {
      getInfoList(_id);
    }
  };

  const getInfoList = async (id) => {
    const res = await getApi(`getGameInfo/${id}`);
    if (res?.status == 200) {
      setGameInfoList(res?.data?.data);
    } else {
      setGameInfoList([]);
    }
  };

  useEffect(() => {
    if (_id) {
      getInfoList(_id);
    }
  }, [_id]);

  return (
    <TableStyle>
      <GameInfoDialogForm
        open={open}
        handleClose={() => {
          setEditData({});
          setOpen(false);
        }}
        game_id={_id}
        editData={editData}
        getInfoList={getInfoList}
      />
      <Card sx={{ p: 2, height: 'auto', minHeight: '600px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => {
              setEditData({});
              setOpen(true);
            }}
          >
            Add Game Info
          </Button>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {gameInfoList?.length > 0 &&
            gameInfoList?.map((info, index) => (
              <Card key={info._id} sx={{ width: 300, borderRadius: 3, boxShadow: 3 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="textSecondary">
                    #{index + 1}
                  </Typography>
                  <Typography variant="h6" gutterBottom>
                    Language: {info?.language}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {info?.description}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                    <IconButton color="primary" onClick={() => handleEdit(info)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(info._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            ))}
        </Box>
      </Card>
    </TableStyle>
  );
};

export default GameInfoController;
