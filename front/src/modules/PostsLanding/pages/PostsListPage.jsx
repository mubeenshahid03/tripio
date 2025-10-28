import React, { useEffect, useState } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import PostCard from '../components/PostCard';
import { PostsAPI } from '../../../axios';
import { Link } from 'react-router-dom';

const PostsListPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const response = await PostsAPI.getAllPostsWithStats();
      if (response?.code === 200) {
        setPosts(response?.data?.data);
      }
    };
    fetchPosts();
  }, []);

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Latest Posts
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto' }}>
          Explore our collection of thought-provoking articles on technology, design, lifestyle, and more.
        </Typography>
      </Box>

      {posts.length === 0 ? (

        <Box
          sx={{
            backgroundColor: 'white',
            border: '1px dashed #4fd1c5',
            borderRadius: '10px',
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: '50%',
            mx: 'auto',
            mt: 4
          }}
        >
          <Typography sx={{ fontSize: '20px', fontWeight: 600, color: '#4fd1c5', mb: 1 }}>
            No posts available yet
          </Typography>
          <Typography sx={{ fontSize: '16px', color: '#888', mb: 3 }}>
            Be the first to share your thoughts!
          </Typography>
          <Link
            to="/admin/post"
            style={{
              textDecoration: 'none',
              color: '#4fd1c5',
              fontWeight: '500',
              padding: '8px 16px',
              borderRadius: '4px',
              backgroundColor: '#4FD1C5',
              color: 'white',
              '&:hover': {
                backgroundColor: '#4fd1c5',
                color: 'white'
              }
            }}
          >
            Create your first post
          </Link>
        </Box>
      ) : (
        <Grid
          container
          spacing={2}
          sx={{
            mx: 'auto',
          }}
        >
          {posts.map((post) => (
            <Grid
              item
              key={post._id}
              xs={12}
              sm={6}
              md={4}
              sx={{
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <PostCard post={post} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default PostsListPage;