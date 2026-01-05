import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab, Paper, Avatar, useTheme } from '@mui/material';
import Questionnaire from './Questionnaire';
import ResultsDashboard from './ResultsDashboard';
import HistoryView from './HistoryView';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const PatientPortal = () => {
  const [tabValue, setTabValue] = useState(0);
  const [hasReport, setHasReport] = useState(true); // Mock state
  const theme = useTheme();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleQuestionnaireComplete = (data) => {
    console.log('Questionnaire submitted:', data);
    setTabValue(0); // Switch to results (changed from 1 to 0 for better flow)
  };

  // Mock report data
  const mockReport = {
    date: 'Oct 26, 2023',
    riskScore: 20,
    riskLabel: 'Low Risk',
    prescription: 'Maintain current hydration levels. No immediate concerns.',
    doctorNote: 'Results look good. Keep up the good work!'
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main', mr: 2 }}>
            <AccountCircleIcon sx={{ fontSize: 40 }} />
        </Avatar>
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                Welcome, John
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Patient ID: PAT-2023-001
            </Typography>
        </Box>
      </Box>
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            aria-label="patient portal tabs"
            textColor="primary"
            indicatorColor="primary"
            sx={{
                '& .MuiTab-root': {
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    mr: 4
                }
            }}
        >
          <Tab label="My Results" />
          <Tab label="Health History" />
          <Tab label="Update Profile" />
        </Tabs>
      </Box>

      {tabValue === 0 && (
        <ResultsDashboard report={hasReport ? mockReport : null} />
      )}

      {tabValue === 1 && (
        <HistoryView />
      )}

      {tabValue === 2 && (
        <Questionnaire onComplete={handleQuestionnaireComplete} />
      )}
    </Box>
  );
};

export default PatientPortal;
