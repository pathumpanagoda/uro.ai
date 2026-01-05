import React from 'react';
import { Box, Grid, Paper, Typography, Button, List, ListItem, ListItemText, ListItemAvatar, Avatar, Chip } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const StatCard = ({ title, value, color, icon }) => (
  <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
    <Box>
      <Typography variant="subtitle2" color="text.secondary">{title}</Typography>
      <Typography variant="h4" sx={{ fontWeight: 'bold', my: 1 }}>{value}</Typography>
    </Box>
    <Avatar sx={{ bgcolor: `${color}15`, color: color, width: 56, height: 56 }}>
      {icon}
    </Avatar>
  </Paper>
);

const ClinicianOverview = ({ onNavigate }) => {
  // Mock data
  const stats = {
    pendingReviews: 12,
    totalPatients: 145,
    criticalCases: 3,
    completedToday: 5
  };

  const pendingList = [
      { id: '1', name: 'Kane Peter', risk: 'High', date: 'Oct 20' },
      { id: '2', name: 'Alice Smith', risk: 'High', date: 'Oct 21' },
      { id: '3', name: 'Bob Johnson', risk: 'Moderate', date: 'Oct 21' },
      { id: '4', name: 'John Doe', risk: 'High', date: 'Oct 22' },
  ];

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Dashboard Overview</Typography>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Pending Reviews" value={stats.pendingReviews} color="#f57c00" icon={<AssignmentIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Critical Cases" value={stats.criticalCases} color="#d32f2f" icon={<WarningIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Patients" value={stats.totalPatients} color="#1976d2" icon={<PeopleIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Signed Off Today" value={stats.completedToday} color="#2e7d32" icon={<CheckCircleIcon />} />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
            <Paper sx={{ p: 0, overflow: 'hidden', height: '100%' }}>
                <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Typography variant="h6" fontWeight="bold">Urgent Reviews</Typography>
                    <Button onClick={() => onNavigate('review')}>View All</Button>
                </Box>
                <List sx={{ p: 0 }}>
                    {pendingList.map((item, index) => (
                        <ListItem 
                            key={item.id} 
                            divider={index !== pendingList.length - 1}
                            sx={{ 
                                py: 2, 
                                px: 3,
                                transition: 'background-color 0.2s',
                                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' },
                                display: 'block' // Change to block to allow Grid inside
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: item.risk === 'High' ? 'error.main' : 'warning.main', width: 40, height: 40, fontSize: '1rem' }}>
                                            {item.name.charAt(0)}
                                        </Avatar>
                                    </ListItemAvatar>
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography variant="subtitle1" fontWeight="600" noWrap>{item.name}</Typography>
                                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5, flexWrap: 'wrap', gap: 1 }}>
                                            <Typography variant="body2" color="text.secondary" noWrap>
                                                {item.date}
                                            </Typography>
                                            <Chip 
                                                label={item.risk} 
                                                size="small" 
                                                color={item.risk === 'High' ? 'error' : 'warning'} 
                                                variant="outlined"
                                                sx={{ height: 20, fontSize: '0.75rem' }}
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                                <Button 
                                    variant="contained" 
                                    size="small" 
                                    onClick={() => onNavigate('review')}
                                    sx={{ ml: 2, flexShrink: 0 }}
                                >
                                    Review
                                </Button>
                            </Box>
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
            <Paper sx={{ 
                p: 3, 
                height: '100%', 
                background: 'linear-gradient(135deg, rgba(12, 190, 255, 0.1) 0%, rgba(12, 190, 255, 0.05) 100%)',
                border: '1px solid rgba(12, 190, 255, 0.2)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <Box sx={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    width: '100%', 
                    height: 4, 
                    bgcolor: 'primary.main' 
                }} />
                
                <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', fontWeight: 'bold' }}>Notifications</Typography>
                <Box sx={{ mt: 3 }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>System Update</Typography>
                        <Typography variant="body1" sx={{ mt: 1, lineHeight: 1.6 }}>New AI model version v2.1 deployed for improved crystal detection.</Typography>
                    </Box>
                    
                    <Box>
                       <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>Maintenance</Typography>
                       <Typography variant="body1" sx={{ mt: 1, lineHeight: 1.6 }}>Scheduled maintenance on Sunday 2 AM - 4 AM.</Typography>
                    </Box>
                </Box>
            </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ClinicianOverview;
