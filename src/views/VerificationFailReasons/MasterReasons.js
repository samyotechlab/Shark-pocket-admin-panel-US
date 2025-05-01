import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Box, Tab } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import BankDetailsVerificationFail from './BankDetailsVerificationFail';
import SupportReasonTitle from 'views/SupportReasonTitle/SupportReasonTitle';
import LanguageController from 'views/LanguageController/LanguageController';

const MasterReasons = () => {
  const [activeTab, setActiveTab] = useState('1');
  const handleChange = (event, newValue) => {
    event.preventDefault();
    setActiveTab(newValue);
  };
  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
      <h1>Master</h1>
      <TabContext value={activeTab}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} aria-label="lab API tabs example">
            <Tab label="Bank Verification Fail Reasons" value="1" />
            <Tab label="Support Reasons" value="2" />
            <Tab label="Languages" value="3" />

          </TabList>
        </Box>
        <TabPanel value="1">
            <BankDetailsVerificationFail />
        </TabPanel>
        <TabPanel value="2">
            <SupportReasonTitle />
        </TabPanel>
        <TabPanel value="3">
            <LanguageController />
        </TabPanel>
      </TabContext>
    </Box>
  );
};

export default MasterReasons;
