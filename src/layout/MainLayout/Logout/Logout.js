import { useState, useRef, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// material-ui
import { useTheme } from '@mui/material/styles';

import ConfirmationModal from 'views/User/ConfirmationModal';

// ==============================|| PROFILE MENU ||============================== //

const LogOut = () => {
  const theme = useTheme();
  const customization = useSelector((state) => state.customization);
  const navigate = useNavigate();

  const [openConfimation, setOpenConfirmation] = useState(false);

  const name = localStorage.getItem('name');

  const handleLogout = async () => {
    localStorage.removeItem('id');
    localStorage.removeItem('name');
    localStorage.removeItem('token');
    navigate(`/login`);
  };

  useEffect(() => {
    setOpenConfirmation(true);
  });
  const handleClose = async () => {
    navigate(-1);
  };

  return (
    <>
      <ConfirmationModal
        open={openConfimation}
        setOpen={setOpenConfirmation}
        message={`Do you want to logout your account?`}
        handleConfirm={handleLogout}
      />
    </>
  );
};

export default LogOut;
