import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { styled, useTheme } from '@mui/material/styles';
import { Avatar, Box, Grid, Menu, MenuItem, Typography } from '@mui/material';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import SkeletonEarningCard from 'ui-component/cards/Skeleton/EarningCard';

// assets
import EarningIcon from 'assets/images/icons/earning.svg';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import GetAppTwoToneIcon from '@mui/icons-material/GetAppOutlined';
import FileCopyTwoToneIcon from '@mui/icons-material/FileCopyOutlined';
import PictureAsPdfTwoToneIcon from '@mui/icons-material/PictureAsPdfOutlined';
import ArchiveTwoToneIcon from '@mui/icons-material/ArchiveOutlined';
import Users from 'assets/images/icons/users.svg';

const CardWrapper = styled(MainCard)(({ theme }) => ({
  backgroundColor: 'rgba(106, 23, 0, 0.6)',
  color: '#fff',
  overflow: 'hidden',
  position: 'relative',
  '&:after': {
    content: '""',
    position: 'absolute',
    width: 210,
    height: 210,
    backgroundColor: 'rgba(106, 23, 0, 0.7)',
    borderRadius: '50%',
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
    width: 210,
    height: 210,
    background: '#6A1700',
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

// ===========================|| DASHBOARD DEFAULT - EARNING CARD ||=========================== //

const DraftGame = (props) => {
  const { isLoading, data } = props;
  console.log('data', data);
  const theme = useTheme();

  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      {isLoading ? (
        <SkeletonEarningCard />
      ) : (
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
                            backgroundColor: '#6A1700',
                            color: theme.palette.primary.dark
                          }}
                        >
                          <img
                            height={'70%'}
                            src={Users}
                            alt="No Icons"
                            style={{
                              filter: 'brightness(10) saturate(0)', // Tint to cyan (#00d4ff)
                            }}
                          />
                        </Avatar>
                      </Grid>
                      <Typography
                        sx={{
                          fontSize: '1.5rem',
                          fontWeight: 800,
                          fontFamily: 'Roboto, sans-serif'
                        }}
                      >
                        Draft Game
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

DraftGame.propTypes = {
  isLoading: PropTypes.bool
};

export default DraftGame;
