import React, { useState } from 'react';
import { Box, Typography, Paper, Grid, Divider, List, ListItem, ListItemText, TextField, Button, Avatar } from '@mui/material';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import WarningIcon from '@mui/icons-material/Warning';
import { styled } from '@mui/material/styles';
import microscopyImage from '../../assets/c2.jpg';

const ImageContainer = styled(Box)(({ theme }) => ({
  width: '100%',
  height: 400,
  backgroundColor: '#f5f5f5',
  border: '1px solid #e0e0e0',
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

const DiagnosticView = ({ report }) => {
  const [notes, setNotes] = useState('');

  if (!report) return (
      <Box sx={{ p: 5, textAlign: 'center' }}>
          <Typography color="text.secondary">Select a patient report to view details.</Typography>
      </Box>
  );

  // Mock data if report is simple patient object
  const displayReport = {
      image: report.image && !report.image.includes('placeholder') ? report.image : microscopyImage,
      riskScore: report.riskScore || (report.riskAssessment === 'High' ? 85 : 20),
      riskLabel: report.riskAssessment || 'Normal',
      findings: report.findings || { wbc: 12, rbc: 3, crystals: 'Calcium Oxalate', bacteria: 'None' },
      patientName: report.patientName || report.name,
      patientId: report.patientId || report.id,
      patientAge: report.patientAge || report.age
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">Diagnostic Review: {displayReport.patientName}</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
             <Button variant="outlined" color="error" startIcon={<WarningIcon />}>Flag for Retest</Button>
             <Button variant="contained" color="success" startIcon={<VerifiedUserIcon />}>Verify & Sign Off</Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Microscopy Analysis</Typography>
            <ImageContainer>
              <img 
                src={displayReport.image} 
                alt="Microscopy" 
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
              />
            </ImageContainer>
          </Paper>

          <Paper sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" gutterBottom>Clinical Notes</Typography>
              <TextField 
                multiline
                rows={4}
                fullWidth
                placeholder="Enter clinical observations and recommendations..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ width: 56, height: 56, mr: 2, bgcolor: 'primary.main' }}>
                    {displayReport.patientName.charAt(0)}
                </Avatar>
                <Box>
                    <Typography variant="h6">{displayReport.patientName}</Typography>
                    <Typography variant="body2" color="text.secondary">ID: {displayReport.patientId} | Age: {displayReport.patientAge}</Typography>
                </Box>
            </Box>
            
            <Divider sx={{ mb: 3 }} />

            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>AI Risk Assessment</Typography>
            <Box sx={{ 
                p: 2, 
                bgcolor: displayReport.riskScore > 50 ? 'error.light' : 'success.light', 
                color: displayReport.riskScore > 50 ? 'error.contrastText' : 'success.contrastText',
                borderRadius: 2,
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <Typography fontWeight="bold">{displayReport.riskLabel}</Typography>
                <Typography fontWeight="bold">{displayReport.riskScore}% Probability</Typography>
            </Box>

            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Detailed Findings</Typography>
            <List>
              <ListItem disableGutters divider>
                <ListItemText primary="WBC Count" />
                <Typography fontWeight="bold">{displayReport.findings.wbc} / HPF</Typography>
              </ListItem>
              <ListItem disableGutters divider>
                <ListItemText primary="RBC Count" />
                <Typography fontWeight="bold">{displayReport.findings.rbc} / HPF</Typography>
              </ListItem>
              <ListItem disableGutters divider>
                <ListItemText primary="Crystals" />
                <Typography fontWeight="bold">{displayReport.findings.crystals}</Typography>
              </ListItem>
              <ListItem disableGutters>
                <ListItemText primary="Bacteria" />
                <Typography fontWeight="bold">{displayReport.findings.bacteria}</Typography>
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DiagnosticView;
