import React, { useState } from 'react';
import { Button, Typography } from '@mui/material';
import { deleteApi, getApi, putApi } from 'service/api';
import { useEffect } from 'react';
import ReasonDialogForm from 'views/VerificationFailReasons/ReasonDialogForm';
import LanguageTable from './LanguageTable';

const LanguageController = () => {
  const [languages, setLanguages] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [dialogMode, setDialogMode] = useState('add');
  const [selectedRow, setSelectedRow] = useState({});
  const [loading, setLoading] = useState(false);

  const handleOpenDialog = (mode, index = null) => {
    setDialogMode(mode);
    setEditIndex(index);
    setOpenDialog(true);
    if (mode == 'add') {
      setSelectedRow({});
    }
  };

  const getReasonData = async () => {
    setLoading(true);
    try {
      const response = await getApi('language/list');
      if (response.status == 200) {
        setLanguages(response?.data?.data || []);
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
      const res = await deleteApi(`language/delete/${index}`);
      console.log(res);
      getReasonData();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Typography variant="h3"> Languages</Typography>
        <Button variant="contained" color="primary" onClick={() => handleOpenDialog('add')}>
          Add Language
        </Button>
      </div>
      <LanguageTable
        reasons={languages}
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
        title="Language"
      />
    </div>
  );
};
export default LanguageController;
