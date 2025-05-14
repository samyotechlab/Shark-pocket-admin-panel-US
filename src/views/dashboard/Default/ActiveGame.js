import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme, styled } from '@mui/material/styles';
import { Avatar, Box, Button, Grid, Typography } from '@mui/material';

// third-party
import Chart from 'react-apexcharts';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import SkeletonTotalOrderCard from 'ui-component/cards/Skeleton/EarningCard';

import ChartDataMonth from './chart-data/total-order-month-line-chart';
import ChartDataYear from './chart-data/total-order-year-line-chart';

// assets
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import Users from 'assets/images/icons/users.svg';

const CardWrapper = styled(MainCard)(({ theme }) => ({
    backgroundColor: 'rgba(239, 195, 40, 0.4)',
  color: '#fff',
  overflow: 'hidden',
  position: 'relative',
  '&>div': {
    position: 'relative',
    zIndex: 5
  },
  '&:after': {
    content: '""',
    position: 'absolute',
    width: 210,
    height: 210,
    background: '#EFC328',
    borderRadius: '50%',
    zIndex: 1,
    top: -85,
    right: -95,
    [theme.breakpoints.down('sm')]: {
      top: -105,
      right: -140
    }
  },
  '&:before': {
    content: '""',
    position: 'absolute',
    zIndex: 1,
    width: 210,
    height: 210,
    background: '#EFC328',
    borderRadius: '50%',
    top: -125,
    right: -15,
    opacity: 0.5,
    [theme.breakpoints.down('sm')]: {
      top: -155,
      right: -70
    }
  }
}));

// ==============================|| DASHBOARD - TOTAL ORDER LINE CHART CARD ||============================== //

const ActiveGame = (props) => {
  const { isLoading, data } = props;

  const theme = useTheme();

  const [timeValue, setTimeValue] = useState(false);
  const handleChangeTime = (event, newValue) => {
    setTimeValue(newValue);
  };

  return (
    <>
      {isLoading ? (
        <SkeletonTotalOrderCard />
      ) : (
        // <CardWrapper border={false} content={false}>
        //   <Box sx={{ p: 2.25 }}>
        //     <Grid container direction="column">
        //       <Grid item>
        //         <Grid container justifyContent="space-between">
        //           <Grid item>
        //             <Grid>
        //               <Grid item>
        //                 <Avatar
        //                   sx={{
        //                     ...theme.typography.mediumAvatar,
        //                     cursor: 'pointer',
        //                     backgroundColor:'#EFC328',
        //                     color: theme.palette.primary.dark
        //                   }}
        //                 >
        //                  <img
        //                     height={'70%'}
        //                     src={Users}
        //                     alt="No Icons"
        //                     style={{
        //                      filter: '#EFC328', // Tint to cyan (#00d4ff)
        //                     }}
        //                   />
        //                 </Avatar>
        //               </Grid>
        //               <Typography
        //                 sx={{
        //                   fontSize: '1rem',
        //                   fontWeight: 500
        //                   // color: theme.palette.primary[200]
        //                 }}
        //               >
        //                 Active Game
        //               </Typography>
        //             </Grid>
        //             {/* <Avatar
        //             variant="rounded"
        //             sx={{
        //               ...theme.typography.commonAvatar,
        //               ...theme.typography.largeAvatar,
        //               backgroundColor: theme.palette.primary[800],
        //               color: '#fff',
        //               mt: 1
        //             }}
        //           >
        //             <LocalMallOutlinedIcon fontSize="inherit" />
        //           </Avatar> */}
        //           </Grid>
        //         </Grid>
        //       </Grid>
        //       <Grid item sx={{ mb: 0.75 }}>
        //         <Grid container alignItems="center">
        //           <Grid item xs={6}>
        //             <Grid container alignItems="center">
        //               <Grid item>
        //                 <Typography sx={{ fontSize: '2.125rem', fontWeight: 500, mr: 1, mt: 1.75, mb: 0.75 }}>{data}</Typography>
        //               </Grid>
        //             </Grid>
        //           </Grid>
        //         </Grid>
        //       </Grid>
        //     </Grid>
        //   </Box>
        // </CardWrapper>

                <CardWrapper border={false} content={false}>
          <Box sx={{ p: 2.25 }}>
            <Grid container direction="column">
              <Grid item>
                <Grid container justifyContent="space-between">
                  <Grid item>
                    <Grid>
                      <Grid item>
                        <Avatar
                          sx={{
                            ...theme.typography.mediumAvatar,
                            cursor: 'pointer',
                            backgroundColor: '#EFC328',
                            color: theme.palette.primary.dark,
                          }}
                        >
                          <img
                            height={'70%'}
                            src={Users}
                            alt="No Icons"
                            style={{
                             filter: '#EFC328', // Tint to cyan (#00d4ff)
                            }}
                          />
                        </Avatar>
                      </Grid>
                      <Typography
                        sx={{
                          fontSize: '1.5rem',
                          fontWeight: 800,
                          color: '#361911',
                          fontFamily: 'Roboto, sans-serif'
                        }}
                      >
                        Active Game
                      </Typography>
                    </Grid>
                    {/* <Avatar
                    variant="rounded"
                    sx={{
                      ...theme.typography.commonAvatar,
                      ...theme.typography.largeAvatar,
                      backgroundColor: theme.palette.primary[800],
                      color: '#fff',
                      mt: 1
                    }}
                  >
                    <LocalMallOutlinedIcon fontSize="inherit" />
                  </Avatar> */}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item sx={{ mb: 0.75 }}>
                <Grid container alignItems="center">
                  <Grid item xs={6}>
                    <Grid container alignItems="center">
                      <Grid item>
                        <Typography sx={{
                          fontSize: '2.125rem',
                          fontWeight: 500, mr: 1, mt: 1.75, mb: 0.75,
                          color: '#361911',
                          fontFamily: 'Roboto, sans-serif'
                        }}>{data}</Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </CardWrapper>
      )}
    </>
  );
};

ActiveGame.propTypes = {
  isLoading: PropTypes.bool
};

export default ActiveGame;
