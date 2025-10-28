import React from 'react';
import { Box, Avatar, Typography } from '@mui/material';

const AuthorInfo = ({ author }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Avatar
        src={author.image ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${author.image}` : null}
        alt={author.name}
        sx={{ width: 48, height: 48 }}
      />
      <Box sx={{ ml: 2 }}>
        <Typography variant="subtitle1" fontWeight="medium">
          {author.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Author
        </Typography>
      </Box>
    </Box>
  );
};

export default AuthorInfo;