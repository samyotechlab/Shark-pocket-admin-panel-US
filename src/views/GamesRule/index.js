/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation, Link } from 'react-router-dom';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import ViewIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import Iconify from '../../ui-component/iconify';
import Modal from '@mui/material/Modal';

// @mui
import { Stack, Button, Container, Typography, Box, Card, IconButton, Grid } from '@mui/material';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import TableStyle from '../../ui-component/TableStyle';
import * as yup from 'yup';
import { useFormik } from 'formik';
import { getApi, postApi, getByPostApi } from '../../service/api';
import NumberSelection from './NumberSelection';
import NegativePoint from './NegativePoint';
import SuperNumber from './SuperNumber';
import BonusPoint from './BonusPoint';
import PayerRanking from './PlayerRanking';
// ----------------------------------------------------------------------

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  p: 4
};

const GameRule = (props) => {
  //   const { state } = useLocation();
  //   console.log('state', state);

  const { _id } = useParams();
  const gymId = localStorage.getItem('id');
  const [activeTab, setActiveTab] = useState('1');
  //   useEffect(() => {
  //     setActiveTab(state);
  //   }, [state]);
  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <>
      <Container>
        <Stack direction="row" alignItems="center" mb={5} justifyContent={'space-between'}>
          <Typography variant="h4">GameList</Typography>
          <Stack direction="row" alignItems="center" justifyContent={'flex-end'}>
            <Link to="/" style={{ textDecoration: 'none', fontSize: 16 }}>
              Dashboard
            </Link>
            /
            <Link to="" style={{ color: 'blue', textDecoration: 'none', fontSize: 16 }}>
              GameList
            </Link>
          </Stack>
        </Stack>
        <Box sx={{ width: '100%', typography: 'body1' }}>
          <TabContext value={activeTab}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <TabList onChange={handleChange} aria-label="lab API tabs example">
                <Tab label="Number Selection" value="1" />
                <Tab label="Negative Point" value="2" />
                <Tab label="Super Number" value="3" />
                <Tab label="Bonus Points" value="4" />
                <Tab label="Payer Ranking" value="5" />
              </TabList>
            </Box>
            <TabPanel value="1">
              <TableStyle>
                <Container>
                  <TableStyle>
                    <Box width="100%">
                      <Card style={{ height: '600px', paddingTop: '15px' }}>
                        <NumberSelection />
                      </Card>
                    </Box>
                  </TableStyle>
                </Container>
              </TableStyle>
            </TabPanel>
            <TabPanel value="2">
              <TableStyle>
                <Container>
                  <TableStyle>
                    <Box width="100%">
                      <Card style={{ height: '600px', paddingTop: '15px' }}>
                        <NegativePoint />
                      </Card>
                    </Box>
                  </TableStyle>
                </Container>
              </TableStyle>
            </TabPanel>
            <TabPanel value="3">
              <Container>
                <TableStyle>
                  <Box width="100%">
                    <Card style={{ height: '600px', paddingTop: '15px' }}>
                      <SuperNumber />
                    </Card>
                  </Box>
                </TableStyle>
              </Container>
            </TabPanel>
            <TabPanel value="4">
              <Container>
                <TableStyle>
                  <Box width="100%">
                    <Card style={{ height: '800px', paddingTop: '15px' }}>
                      <BonusPoint />
                    </Card>
                  </Box>
                </TableStyle>
              </Container>
            </TabPanel>
            <TabPanel value="5">
              <Container>
                <TableStyle>
                  <Box width="100%">
                    <Card style={{ height: '600px', paddingTop: '15px' }}>
                      <PayerRanking />
                    </Card>
                  </Box>
                </TableStyle>
              </Container>
            </TabPanel>
          </TabContext>
        </Box>
      </Container>
    </>
  );
};

export default GameRule;
