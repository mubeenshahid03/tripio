import React from 'react'
import { Box, useMediaQuery, useTheme } from '@mui/material';
import ChatLayout from "../components/ChatLayout"

const ChatPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <Box sx={{ height: '100vh', display: 'flex', width: '100%' }}>
      <ChatLayout isMobile={isMobile} />
    </Box>
  )
}

export default ChatPage
