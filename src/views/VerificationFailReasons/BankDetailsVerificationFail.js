import React, { useState } from 'react';
import { Button, Typography } from '@mui/material';
import ReasonDialogForm from './ReasonDialogForm';
import ReasonsTable from './ReasonTable';
import { deleteApi, getApi, putApi } from 'service/api';
import { useEffect } from 'react';

const BankDetailsVerificationFail = () => {
  const [reasons, setReasons] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [dialogMode, setDialogMode] = useState('add');
  const [selectedRow, setSelectedRow] = useState({});
  const [loading, setLoading] = useState(false);

  const handleOpenDialog = (mode, index = null) => {
    setDialogMode(mode);
    setEditIndex(index);
    setOpenDialog(true);
    if(mode=="add"){
      setSelectedRow({});
    }
  };

  const getReasonData = async () => {
    setLoading(true);
    try {
      const response = await getApi('reason/list');
      console.log(response);
      if (response.status == 200) {
        setReasons(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReasonData();
  }, []);
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditIndex(null);
  };

  const handleDelete = async (index) => {
    try {
      const res = await deleteApi(`reason/delete/${index}`);
      console.log(res);
      getReasonData();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Typography variant="h3">Bank Verification Fail Reasons</Typography>
        <Button variant="contained" color="primary" onClick={() => handleOpenDialog('add')}>
          Add Fail Reason
        </Button>
      </div>
      <ReasonsTable
        reasons={reasons}
        onDelete={handleDelete}
        onEdit={(index) => handleOpenDialog('edit', index)}
        setSelectedRow={setSelectedRow}
        loading={loading}
      />
      <ReasonDialogForm
        open={openDialog}
        handleClose={handleCloseDialog}
        defaultValues={selectedRow}
        mode={dialogMode}
        getReasonData={getReasonData}
        setSelectedRow={setSelectedRow}
      />
    </div>
  );
};

export default BankDetailsVerificationFail;
