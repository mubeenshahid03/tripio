import React, { useState } from 'react';
import {
  Box,
  Typography,
  Avatar,
  Button,
  Paper,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { ThumbsUp, MessageCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns'
import CommentForm from './CommentForm';


const MAX_COMMENT_DEPTH = 3;

const CommentItem = ({
  comment,
  replies,
  onReply,
  onLike,
  level,
  currentUser,
  getReplies
}) => {
  const [replyVisible, setReplyVisible] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleReply = (content) => {
    onReply(content, comment._id); // Pass parent_id as comment._id
    setReplyVisible(false);
  };

  const handleLike = () => {
    onLike(comment._id);
  };

  const toggleReply = () => {
    setReplyVisible(!replyVisible);
  };

  // Safely handle invalid or missing date
  let commentDate = '';
  if (comment.date) {
    const dateObj = new Date(comment.date);
    if (!isNaN(dateObj)) {
      commentDate = formatDistanceToNow(dateObj, { addSuffix: true });
    }
  }

  return (
    <Box
      sx={{
        mt: 2,
        ml: level > 0 ? 4 : 0,
        pl: level > 0 ? 2 : 0,
        borderLeft: level > 0 ? `2px solid ${theme.palette.divider}` : 'none'
      }}
      className="comment-transition"
    >
      <Paper
        elevation={0}
        sx={{
          p: 2,
          bgcolor: level % 2 === 1 ? 'rgba(0, 0, 0, 0.02)' : 'transparent',
          borderRadius: '8px'
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <Avatar
            src={
              (comment.user_id && comment.user_id.image)
                ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${comment.user_id.image}`
                : (comment.userData && comment.userData.image)
                  ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${comment.userData.image}`
                  : null
            }
            alt={
              (comment.user_id && comment.user_id.name)
                ? comment.user_id.name
                : (comment.userData && comment.userData.name)
                  ? comment.userData.name
                  : ''
            }
            sx={{ width: 40, height: 40 }}
          >
            {!(comment.user_id?.image || comment.userData?.image) && ((comment.user_id?.name?.[0]) || (comment.userData?.name?.[0]) || '')}
          </Avatar>
          <Box sx={{ ml: 2, flexGrow: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
              <Typography variant="subtitle2" fontWeight="bold">
                {(comment.user_id && comment.user_id.name)
                  ? comment.user_id.name
                  : (comment.userData && comment.userData.name)
                    ? comment.userData.name
                    : 'Unknown User'}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                {commentDate}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ my: 1 }}>
              {comment.content}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Button
                startIcon={<ThumbsUp size={16} />}
                size="small"
                onClick={handleLike}
                color="primary"
                sx={{
                  background: "transparent",
                  color: "black",
                  mr: 2,
                  ':hover': {
                    background: "transparent",
                    color: "black"
                  }
                }}
              >
                {comment.likes > 0 && comment.likes}
              </Button>

              <Button
                startIcon={<MessageCircle size={16} />}
                size="small"
                onClick={toggleReply}
                color="secondary"
                sx={{
                  background: "transparent",
                  color: "black",
                  ':hover': {
                    background: "transparent",
                    color: "black",
                  }
                }}
              >
                Reply
              </Button>
            </Box>

            {replyVisible && (
              <Box sx={{ mt: 2 }}>
                <CommentForm
                  onSubmit={handleReply}
                  user={currentUser}
                  isReply
                  parent_Id={comment._id} // Pass parentId to CommentForm
                />
              </Box>
            )}
          </Box>
        </Box>
      </Paper>

      {replies.length > 0 && (
        <Box sx={{ mt: 1 }}>
          {replies.map(reply => {
            const nestedReplies = getReplies(reply._id);
            if (level < MAX_COMMENT_DEPTH) {
              return (
                <CommentItem
                  key={reply._id}
                  comment={reply}
                  replies={nestedReplies}
                  onReply={onReply}
                  onLike={onLike}
                  level={level + 1}
                  currentUser={currentUser}
                  getReplies={getReplies}
                />
              );
            } else {
              // Flattened replies at max depth
              return (
                <React.Fragment key={reply._id}>
                  <CommentItem
                    comment={reply}
                    replies={[]}
                    onReply={onReply}
                    onLike={onLike}
                    level={level + 1}
                    currentUser={currentUser}
                    getReplies={getReplies}
                  />
                  {nestedReplies.map(nestedReply => (
                    <CommentItem
                      key={nestedReply._id}
                      comment={nestedReply}
                      replies={[]}
                      onReply={onReply}
                      onLike={onLike}
                      level={level + 1}
                      currentUser={currentUser}
                      getReplies={getReplies}
                    />
                  ))}
                </React.Fragment>
              );
            }
          })}
        </Box>
      )}
    </Box>
  );
};

export default CommentItem;