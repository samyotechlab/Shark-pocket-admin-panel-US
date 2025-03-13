import { useSelector } from 'react-redux';

import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, StyledEngineProvider } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// routing
import Routing from 'routes';
import { Route, Routes, Navigate } from 'react-router';

// defaultTheme
import themes from 'themes';

// project imports
import NavigationScroll from 'layout/NavigationScroll';
import AuthLogin3 from './views/pages/authentication/authentication3/Login3';
import SignUp from './views/pages/authentication/authentication3/Register3';
import { useEffect } from 'react';

// ==============================|| APP |y|============================== //

const App = () => {
  const customization = useSelector((state) => state.customization);
  const token = localStorage.getItem('token');
  useEffect(() => {
    if (token && window.location.pathname === '/login') {
      window.location.href = '/';
    }
  }, [token]);

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={themes(customization)}>
        <CssBaseline />
        <ToastContainer />
        <NavigationScroll>
          {token ? (
            <Routing />
          ) : (
            <Routes>
              <Route path="/login" element={<AuthLogin3 />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          )}
        </NavigationScroll>
      </ThemeProvider>
    </StyledEngineProvider>
  );
};

export default App;
