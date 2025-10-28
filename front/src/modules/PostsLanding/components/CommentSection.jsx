import React, { useState, useEffect } from 'react';
import { Box, Typography, Divider } from '@mui/material';
import CommentForm from './CommentForm';
import CommentList from './CommentList';
import { useSelector } from 'react-redux';
import { CommentAPI } from '../../../axios';

const CommentSection = ({ post_id, postComments }) => {
  const [comments, setComments] = useState([]); // Start with empty, always fetch
  const { user } = useSelector(({ auth }) => auth);

  // Fetch latest comments from API
  const fetchComments = async () => {
    try {
      const res = await CommentAPI.getCommentsByPostId(post_id);
      if (res?.data) {
        setComments(res.data);
      }
    } catch (error) {
      // Optionally handle error
    }
  };

  useEffect(() => {
    fetchComments(); // Always fetch on mount or when post_id changes
  }, [post_id]);

  const addComment = async (content, parent_id = null) => {
    try {
      await CommentAPI.createComment({ content, post_id, parent_id });
      await fetchComments(); // Fetch latest comments after adding
    } catch (error) {
      console.error('Failed to create comment:', error);
    }
  };

  const handleLike = async (comment_id) => {
    try {
      await CommentAPI.likeComment({ comment_id, post_id });
      await fetchComments(); // Fetch latest comments after like
    } catch (error) {
      // Optionally handle error
    }
  };

  const rootComments = comments.filter(comment => !comment.parent_id);

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom fontWeight="bold">
        Comments ({comments.length})
      </Typography>

      <CommentForm onSubmit={addComment} />

      <Divider sx={{ my: 3 }} />

      <CommentList
        comments={comments}
        rootComments={rootComments}
        onReply={addComment} // Passes parent_id as _id of parent comment for threads
        onLike={handleLike}
        currentUser={user}
      />
    </Box>
  );
};

export default CommentSection;