import React from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, Divider, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import WaterDropIcon from '@mui/icons-material/WaterDrop';

const ResultsDashboard = ({ report }) => {
  if (!report) return (
    <Paper sx={{ p: 4, textAlign: 'center' }}>
      <Typography color="text.secondary">No recent reports found. Please check back later.</Typography>
    </Paper>
  );

  const isHighRisk = report.riskScore > 50;
  const riskColor = isHighRisk ? 'error' : 'success';
  const bgColor = isHighRisk ? 'rgba(255, 23, 68, 0.05)' : 'rgba(0, 230, 118, 0.05)';
  const borderColor = isHighRisk ? 'rgba(255, 23, 68, 0.2)' : 'rgba(0, 230, 118, 0.2)';

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>Your Latest Results</Typography>
        <Typography variant="body2" color="text.secondary">
          Analysis Date: {report.date || 'Oct 26, 2023'}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Card 
            sx={{ 
                height: '100%', 
                bgcolor: bgColor, 
                border: `1px solid ${borderColor}`,
                boxShadow: 'none',
                position: 'relative',
                overflow: 'visible'
            }}
          >
            <CardContent sx={{ textAlign: 'center', py: 6 }}>
              {isHighRisk ? (
                <WarningIcon sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
              ) : (
                <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
              )}
              
              <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ color: `${riskColor}.main` }}>
                {report.riskScore}%
              </Typography>
              
              <Chip 
                label={report.riskLabel || (isHighRisk ? 'High Risk Detected' : 'Low Risk')} 
                color={riskColor}
                sx={{ px: 2, py: 0.5, fontWeight: 'bold', fontSize: '1rem' }}
              />

              <Typography variant="body2" color="text.secondary" sx={{ mt: 3, maxWidth: 300, mx: 'auto' }}>
                Based on AI analysis of your urine microscopy sample.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 4, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LocalHospitalIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Doctor's Recommendations</Typography>
            </Box>
            
            <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>PRESCRIPTION / NOTES</Typography>
                <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
                    {report.prescription || 'Drink plenty of water. Follow up in 3 months.'}
                </Typography>
            </Box>
            
            <Divider sx={{ mb: 3 }} />
            
            <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>LIFESTYLE ADJUSTMENTS</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, mb: 2 }}>
                    <WaterDropIcon sx={{ color: '#29b6f6', mr: 2 }} />
                    <Typography>Increase daily water intake to 2.5L</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ width: 24, display: 'flex', justifyContent: 'center', mr: 2 }}>•</Box>
                    <Typography>Reduce sodium intake (salt)</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ width: 24, display: 'flex', justifyContent: 'center', mr: 2 }}>•</Box>
                    <Typography>Limit oxalate-rich foods (spinach, nuts)</Typography>
                </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ResultsDashboard;
