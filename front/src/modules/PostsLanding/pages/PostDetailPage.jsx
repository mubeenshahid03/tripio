import React, { useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import {
    Typography,
    Box,
    Button,
    Divider,
    Paper,
    useTheme,
    useMediaQuery,
    Chip,
    Snackbar,
    Alert
} from '@mui/material';
import { ArrowLeft, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import CommentSection from '../components/CommentSection';
import AuthorInfo from '../components/AuthorInfo';
import PostActions from '../components/PostActions';
import FeedbackDialog from '../components/FeedbackDialog';
import { LikeAPI, ShareAPI, FavoriteAPI, FeedbackAPI } from '../../../axios';

const PostDetailPage = () => {
    const location = useLocation();
    const post = location.state?.post || null;

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const [reactions, setReactions] = useState({ likes: post.likesCount });
    const [bookmarks, setBookmarks] = useState(post.favoritesCount);
    const [shares, setShares] = useState(post.sharesCount);
    const [feedbackOpen, setFeedbackOpen] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    if (!post) {
        return (
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h5">Post not found</Typography>
                <Button
                    component={Link}
                    to="/"
                    startIcon={<ArrowLeft />}
                    sx={{ mt: 2 }}
                >
                    Back to posts
                </Button>
            </Box>
        );
    }

    const handleReaction = async (type) => {
        try {
            await LikeAPI.createLike({ post_id: post._id, type });
            setReactions(prev => ({
                ...prev,
                [type]: (prev[type] || 0) + 1
            }));
            setSnackbar({
                open: true,
                message: 'Thanks for your reaction!',
                severity: 'success'
            });
        } catch (error) {
            setSnackbar({
                open: true,
                message: 'Failed to react. Please try again.',
                severity: 'error'
            });
        }
    };

    const handleBookmark = async () => {
        try {
            await FavoriteAPI.createFavorite({ post_id: post._id });
            setBookmarks(prev => prev + 1);
            setSnackbar({
                open: true,
                message: 'Post bookmarked!',
                severity: 'success'
            });
        } catch (error) {
            setSnackbar({
                open: true,
                message: 'Failed to bookmark. Please try again.',
                severity: 'error'
            });
        }
    };

    const handleShare = async () => {
        try {
            await ShareAPI.createShare({ post_id: post._id });
            setShares(prev => prev + 1);
            if (navigator.share) {
                navigator.share({
                    title: post.title,
                    text: post.excerpt,
                    url: window.location.href
                });
            }
        } catch (error) {
            setSnackbar({
                open: true,
                message: 'Failed to share. Please try again.',
                severity: 'error'
            });
        }
    };

    const handleFeedbackSubmit = async (rating, comment) => {
        try {
            await FeedbackAPI.createFeedback({
                post_id: post._id,
                stars: rating,
                comment
            });
            setSnackbar({
                open: true,
                message: 'Thank you for your feedback!',
                severity: 'success'
            });
        } catch (error) {
            setSnackbar({
                open: true,
                message: 'Failed to submit feedback. Please try again.',
                severity: 'error'
            });
        }
    };

    return (
        <Box className="fade-in">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Button
                    variant="outlined-blue-black"
                    component={Link}
                    to="/"
                    startIcon={<ArrowLeft />}
                    color="primary"
                >
                    Back to posts
                </Button>
                <Button
                    variant="outlined-blue-black"
                    color="primary"
                    onClick={() => setFeedbackOpen(true)}
                >
                    Give Feedback
                </Button>
            </Box>

            <Paper elevation={0} sx={{ mb: 4, overflow: 'hidden', borderRadius: '12px' }}>
                <Box
                    sx={{
                        height: { xs: '200px', sm: '300px', md: '400px' },
                        position: 'relative',
                    }}
                >
                    <Box
                        component="img"
                        src={`${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${post.image}`}
                        alt={post.title}
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'center',
                        }}
                    />
                </Box>
            </Paper>

            <Box sx={{ maxWidth: '800px', mx: 'auto' }}>
                <Box sx={{ mb: 2 }}>
                    {post.interests?.map(interests => (
                        <Chip
                            key={interests}
                            label={interests}
                            size="small"
                            sx={{ mr: 0.5, mb: 0.5 }}
                        />
                    ))}
                </Box>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {post?.createdAt ? formatDistanceToNow(new Date(post?.createdAt), { addSuffix: true }) : ''}
                </Typography>

                <Typography
                    variant={isMobile ? 'h4' : 'h3'}
                    component="h1"
                    gutterBottom
                    sx={{ fontWeight: 'bold', mb: 3 }}
                >
                    {post.title}
                </Typography>

                <AuthorInfo author={post?.user_id} />

                <PostActions
                    post={post}
                    postId={post?.id}
                    reactions={reactions}
                    commentsCount={post?.commentsCount}
                    bookmarks={bookmarks}
                    shares={shares}
                    onReaction={handleReaction}
                    onBookmark={handleBookmark}
                    onShare={handleShare}
                />

                <Divider sx={{ my: 4 }} />

                <Box
                    sx={{ mb: 4 }}
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                <Divider sx={{ my: 4 }} />

                <CommentSection post_id={post?._id} postComments={post?.comments} />
            </Box>

            <FeedbackDialog
                open={feedbackOpen}
                onClose={() => setFeedbackOpen(false)}
                onSubmit={handleFeedbackSubmit}
            />

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default PostDetailPage;