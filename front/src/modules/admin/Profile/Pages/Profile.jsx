import React from 'react'
import { Tabs, Tab, Box, Card, CardContent, Typography, useMediaQuery } from '@mui/material';
import UpdateProfile from '../Components/UpdateProfile';
import UpdateInterest from '../Components/UpdateInterest';
import UpdatePassword from '../Components/UpdatePassword';

const Profile = () => {
  const [activeTab, setActiveTab] = React.useState(0);
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{
      width: '100%',
      typography: 'body1',
      padding: 2,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        aria-label="profile tabs"
        variant={isSmallScreen ? 'fullWidth' : 'standard'}
        centered
      >
        <Tab label="Profile" sx={{ fontWeight: 600, color: 'primary.black', fontSize: 16, textTransform: "capitalize" }} />
        <Tab label="Interests" sx={{ fontWeight: 600, color: 'primary.black', fontSize: 16, textTransform: "capitalize" }} />
        <Tab label="Password" sx={{ fontWeight: 600, color: 'primary.black', fontSize: 16, textTransform: "capitalize" }} />
      </Tabs>
      {activeTab === 0 && (
        <Card sx={{
          marginTop: 2,
          boxShadow: "none",
          width: '100%',
          maxWidth: 600,
          borderRadius: "12px",
          p: 7
        }}>

          <UpdateProfile />
        </Card>
      )}
      {activeTab === 1 && (
        <Card sx={{
          marginTop: 2,
          boxShadow: "none",
          width: '100%',
          maxWidth: 800,
          borderRadius: "12px",
          p: 5
        }}>

          <UpdateInterest />
        </Card>
      )}
      {activeTab === 2 && (
        <Card sx={{
          marginTop: 2,
          boxShadow: "none",
          width: '100%',
          maxWidth: 600,
          borderRadius: "12px",
          p: 7
        }}>
          <UpdatePassword />
        </Card>
      )}
    </Box>
  )
}

export default Profile