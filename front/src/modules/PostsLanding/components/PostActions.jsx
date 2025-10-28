import React, { useState } from 'react';
import { Box, IconButton, Tooltip, Badge, Menu, MenuItem, Typography } from '@mui/material';
import { 
  ThumbsUp, 
  Heart, 
  Share2, 
  Bookmark, 
  MessageCircle, 
  PartyPopper,
  Brain,
} from 'lucide-react';

const PostActions = ({
  post,
  postId,
  reactions,
  commentsCount,
  bookmarks,
  shares,
  onReaction,
  onBookmark,
  onShare
}) => {
  console.log('PostActions component rendered with post:', post);
  const title = post?.name || post?.title || '';
  const author = post?.user_id?.name || 'Unknown';
  const excerpt = post?.about || post?.excerpt || '';

  const [anchorEl, setAnchorEl] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleReactionClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleReactionClose = (type) => {
    setAnchorEl(null);
    if (type) {
      onReaction(type);
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    onBookmark();
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      {/* Show post title and author for demonstration */}
      <Box sx={{ mr: 2 }}>
        <Typography variant="caption" color="text.secondary">
          {title} by {author}
        </Typography>
      </Box>

      <Tooltip title="React">
        <IconButton onClick={handleReactionClick} color="primary">
          <Badge badgeContent={Object.values(reactions || {}).reduce((a, b) => a + b, 0)} color="primary">
            <ThumbsUp size={20} />
          </Badge>
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => handleReactionClose()}
      >
        <MenuItem onClick={() => handleReactionClose('like')}>
          <ThumbsUp size={16} /> <Typography sx={{ ml: 1 }}>Like</Typography>
        </MenuItem>
        <MenuItem onClick={() => handleReactionClose('love')}>
          <Heart size={16} /> <Typography sx={{ ml: 1 }}>Love</Typography>
        </MenuItem>
        <MenuItem onClick={() => handleReactionClose('celebrate')}>
          <PartyPopper size={16} /> <Typography sx={{ ml: 1 }}>Celebrate</Typography>
        </MenuItem>
        <MenuItem onClick={() => handleReactionClose('insightful')}>
          <Brain size={16} /> <Typography sx={{ ml: 1 }}>Insightful</Typography>
        </MenuItem>
      </Menu>

      <Tooltip title="Comments">
        <IconButton color="primary">
          <Badge badgeContent={commentsCount} color="primary">
            <MessageCircle size={20} />
          </Badge>
        </IconButton>
      </Tooltip>

      <Tooltip title={isBookmarked ? "Bookmarked" : "Bookmark"}>
        <IconButton onClick={handleBookmark} color={isBookmarked ? "secondary" : "primary"}>
          <Badge badgeContent={bookmarks} color="primary">
            <Bookmark size={20} />
          </Badge>
        </IconButton>
      </Tooltip>

      <Tooltip title="Share">
        <IconButton onClick={onShare} color="primary">
          <Badge badgeContent={shares} color="primary">
            <Share2 size={20} />
          </Badge>
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default PostActions;