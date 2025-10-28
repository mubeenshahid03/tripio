import React, { useState } from 'react';
import { Card, CardContent, CardMedia, Typography, Box, Avatar, Chip } from '@mui/material';
import { formatDistanceToNow } from 'date-fns';
import PostActions from './PostActions';
import { useNavigate } from 'react-router-dom';
import { LikeAPI, FavoriteAPI, ShareAPI } from '../../../axios';

const PostCard = ({ post }) => {
  const title = post.title || '';
  const image = post.image || '';
  const excerpt = post.about || post.excerpt || '';
  const author = {
    name: post.user_id?.name || 'Unknown',
    email: post.user_id?.email || '',
    avatar: post.user_id?.image || '',
  };
  const tags = post.interests || post.tags || [];
  const date = post.createdAt || new Date();
  const commentsCount = post.commentsCount || post.comments.length || 0;
  const likesCount = post.likesCount || 0;
  const sharesCount = post.sharesCount || 0;
  const favoritesCount = post.favoritesCount || 0;
  const [reactions, setReactions] = useState({ like: likesCount });
  const [bookmarks, setBookmarks] = useState(favoritesCount);
  const [shares, setShares] = useState(sharesCount);

  const navigate = useNavigate();

  const handleReaction = async (type) => {
    try {
      await LikeAPI.createLike({ post_id: post._id || post.id, type });
      setReactions(prev => ({ ...prev, [type]: (prev[type] || 0) + 1 }));
    } catch (e) {
      console.log('Error liking comment:', e);
    }
  };

  const handleBookmark = async () => {
    try {
      await FavoriteAPI.createFavorite({ post_id: post._id || post.id });
      setBookmarks(prev => prev + 1);
    } catch (e) {
      console.log('Error bookmarking comment:', e);
    }
  };

  const handleShare = async () => {
    try {
      await ShareAPI.createShare({ post_id: post._id || post.id });
      setShares(prev => prev + 1);
      if (navigator.share) {
        navigator.share({
          title,
          text: excerpt,
          url: window.location.href
        });
      }
    } catch (e) {
      console.log('Error sharing comment:', e);
    }
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        maxWidth: 500,
        mx: 'auto',
        boxShadow: "none",
        border: "1px solid gray",
        borderRadius: "12px"
      }}
    >
      <Box
        onClick={() => {
          navigate(`/post/post-detail/${post._id || post.id}`, { state: { post } });
        }}
        sx={{ position: 'relative', paddingTop: '100%', cursor: 'pointer' }}
      >
        <CardMedia
          component="img"
          image={`${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${image}`}
          alt={title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 1 }}>
          {tags?.map(tag => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{ mr: 0.5, mb: 0.5 }}
            />
          ))}
        </Box>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {formatDistanceToNow(new Date(date), { addSuffix: true })}
        </Typography>
        <Typography
          onClick={() => {
            navigate(`/post/post-detail/${post._id || post.id}`);
          }}
          variant="h6"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            color: 'text.primary',
            textDecoration: 'none',
            '&:hover': {
              color: 'primary.main',
            }
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            flexGrow: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {excerpt}
        </Typography>
        <Box sx={{ mt: 'auto' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar
              src={author?.avatar ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${author?.avatar}` : null}
              alt={author.name}
              sx={{ width: 32, height: 32 }}
            >
              {author.name ? author.name.charAt(0).toUpperCase() : null}
            </Avatar>
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              By {author.name}
            </Typography>
          </Box>
          <PostActions
            post={post}
            postId={post._id || post.id}
            reactions={reactions}
            commentsCount={commentsCount}
            bookmarks={bookmarks}
            shares={shares}
            onReaction={handleReaction}
            onBookmark={handleBookmark}
            onShare={handleShare}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default PostCard;