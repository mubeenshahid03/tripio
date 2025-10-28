import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import CommentItem from './CommentItem';

const CommentList = ({ 
  comments, 
  rootComments, 
  onReply, 
  onLike,
  currentUser 
}) => {
  if (rootComments.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1" color="text.secondary">
          Be the first to comment on this post!
        </Typography>
      </Box>
    );
  }

  console.log(comments, "in Item ");
  

  const getReplies = (parent_id) => {
    return comments.filter(comment => comment.parent_id === parent_id);
  };

  return (
    <Box>
      {rootComments.map(comment => (
        <CommentItem
          key={comment._id}
          comment={comment}
          replies={getReplies(comment._id)}
          onReply={onReply}
          onLike={onLike}
          level={0}
          currentUser={currentUser}
          getReplies={getReplies}
        />
      ))}
    </Box>
  );
};

export default CommentList;