import React, { useState } from 'react';
import { Box, TextField, Button, Avatar, Paper, useTheme } from '@mui/material';
import { Send } from 'lucide-react';
import { useSelector } from 'react-redux';

const CommentForm = ({
  onSubmit,
  isReply = false,
  parent_Id = null,
}) => {
  const [content, setContent] = useState('');
  const theme = useTheme();
  const { user } = useSelector(({ auth }) => auth);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (content.trim() === '') return;

    onSubmit(content, parent_Id); // Pass parent_Id to onSubmit
    setContent('');
  };

  return (
    <Paper
      elevation={0}
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: 2,
        bgcolor: isReply ? 'transparent' : 'background.paper',
        border: isReply ? 'none' : `1px solid ${theme.palette.divider}`,
        borderRadius: '8px'
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
        <Box sx={{ position: 'relative' }}>
          <Avatar
            src={user?.image ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${user?.image}` : null}
            alt={user?.name}
            sx={{
              width: isReply ? 32 : 40,
              height: isReply ? 32 : 40,
              mr: 2
            }}
          >
            {!user?.image && user?.name?.[0]}
          </Avatar>
        </Box>

        <TextField
          fullWidth
          multiline
          minRows={isReply ? 1 : 2}
          maxRows={4}
          placeholder={isReply ? "Write a reply..." : "Share your thoughts..."}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          variant="outlined"
          size={isReply ? "small" : "medium"}
          sx={{ mr: 2 }}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={content.trim() === ''}
          startIcon={<Send size={16} />}
          sx={{
            mt: isReply ? 0 : 1,
            height: isReply ? '40px' : 'auto'
          }}
        >
          {isReply ? "Reply" : "Comment"}
        </Button>
      </Box>
    </Paper>
  );
};

export default CommentForm;