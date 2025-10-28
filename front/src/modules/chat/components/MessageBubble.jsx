import React, { useState } from 'react';
import { Box, Typography, Avatar, Paper, Tooltip, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Button, CircularProgress } from '@mui/material';
import { formatMessageTime } from '../../../utils/dateFormat';
import { useSelector } from 'react-redux';
import personalChatApi from '../../../axios/chats/personalChat';

const MessageBubble = ({
  message,
  showAvatar
}) => {
  console.log('MessageBubble rendered with message:', message);

  const user = useSelector(state => state.auth.user);
  console.log('Current user:', user);

  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  // Only allow context menu for other users
  const isCurrentUser = user && message.sender && (message.sender._id === user._id);
  const messageText = message.content || message.text || '';
  const avatarSrc = message.sender.image || message.sender.avatar || null;
  const avatarAlt = message.sender.name || '';
  const avatarFallback = avatarAlt ? avatarAlt.charAt(0).toUpperCase() : '';

  const handleAvatarContextMenu = (e) => {
    if (!isCurrentUser) {
      e.preventDefault();
      setOpenDialog(true);
    }
  };

  const handleDialogClose = () => setOpenDialog(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await personalChatApi.SendRequestToUser(message.sender._id);
      setOpenDialog(false);
      // Optionally show a notification
    } catch (error) {
      // Optionally handle error (e.g., show error notification)
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: isCurrentUser ? 'flex-start' : 'flex-end',
        mb: 1,
        maxWidth: '100%',
        alignSelf: isCurrentUser ? 'flex-start' : 'flex-end',
      }}
      className="fade-in"
    >
      {!isCurrentUser && !showAvatar && (
        <Box sx={{ width: 32, mr: 1 }} />
      )}
      <Box sx={{ maxWidth: '100%', display: 'flex', justifyContent: isCurrentUser ? 'flex-end' : 'flex-start' }}>
        <Tooltip
          title={formatMessageTime(new Date(message.timestamp), true)}
          placement={isCurrentUser ? 'left' : 'right'}
        >
          <Stack
            direction={isCurrentUser ? 'row-reverse' : 'row'}
            alignItems="flex-start"
            spacing={1}
          >
            {/* Avatar on side */}
            <Avatar
              src={`${import.meta.env.VITE_API_URL}/static/files/${message?.sender?.image}`}
              alt={avatarAlt}
              sx={{
                width: 32,
                height: 32,
              }}
              onClick={!isCurrentUser ? handleAvatarContextMenu : undefined}
              style={{ cursor: !isCurrentUser ? 'pointer' : 'default' }}
            >
              {!avatarSrc && avatarFallback}
            </Avatar>

            {/* Message bubble */}
            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: isCurrentUser ? 'primary.main' : 'background.paper',
                color: isCurrentUser ? 'white' : 'text.primary',
                maxWidth: '100%',
                border: !isCurrentUser ? '1px solid' : 'none',
                borderColor: 'divider',
              }}
            >
              <Typography variant="body1">{messageText}</Typography>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  textAlign: 'right',
                  mt: 0.5,
                  opacity: 0.8,
                  fontSize: '0.7rem',
                }}
              >
                {formatMessageTime(new Date(message.timestamp))}
              </Typography>
            </Paper>
          </Stack>
        </Tooltip>
      </Box>
      {/* Dialog for personal chat request */}
      <Dialog open={openDialog} onClose={loading ? undefined : handleDialogClose}>
        <DialogTitle>Open Avatar</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
            <Avatar
              src={`${import.meta.env.VITE_API_URL}/static/files/${message?.sender?.image}`}
              alt={avatarAlt}
              sx={{ width: 64, height: 64, mb: 1 }}
            >
              {!avatarSrc && avatarFallback}
            </Avatar>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Do you want a personal chat with <b>{avatarAlt}</b>?
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Please click on Confirm to send request.<br />
              {avatarAlt} will need to accept your request before you can chat.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} color="secondary" disabled={loading}>Cancel</Button>
          <Button onClick={handleConfirm} color="primary" variant="contained" disabled={loading} startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}>
            {loading ? 'Sending...' : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MessageBubble;