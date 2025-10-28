import React, { useState, useEffect } from "react";
import { Box, Typography, Button, IconButton } from "@mui/material";
import { Delete, Edit as EditIcon } from "@mui/icons-material";
import GlobalTable from "../../../../components/table/GlobalTable";
import CreatePostModal from "../components/CreatePostModal";
import EditPostModal from "../components/EditPostModal";
import ConfirmDialog from "../components/ConfirmDialog";
import { PostsAPI } from "../../../../axios";
import { Image } from "antd";

const Post = () => {
    const [open, setOpen] = useState(false);
    const [showEditPost, setShowEditPost] = useState(false);
    const [isEditingPost, setIsEditingPost] = useState(false);
    const [editPostState, setEditPostState] = useState(null);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [postToDelete, setPostToDelete] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 10,
        totalPages: 1,
    });

    const fetchPosts = async (page = 1, limit = 10) => {
        try {
            setLoading(true);
            const response = await PostsAPI.getAllPosts();
            console.log("Posts response:", response);

            if (response.code === 200) {
                const postsData = response?.data;
                setPosts(postsData);
                setPagination(
                    response.pagination || {
                        total: postsData.length,
                        page,
                        limit,
                        totalPages: Math.ceil(postsData.length / limit),
                    }
                );
            } else {
                console.error("Error fetching posts:", response.message);
                setPosts([]);
            }
        } catch (error) {
            console.error("Error fetching posts:", error);
            setPosts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts(pagination.page, pagination.limit);
    }, [pagination.page, pagination.limit]);

    const handlePageChange = (newPage) => {
        fetchPosts(newPage, pagination.limit);
    };

    const handleRowsPerPageChange = (newLimit) => {
        fetchPosts(1, newLimit);
    };

    const handleEditPost = (post) => {
        setEditPostState(post);
        setShowEditPost(true);
    };

    const handleDelete = (post) => {
        setPostToDelete(post);
        setShowDeleteDialog(true);
    };

    const confirmDelete = async () => {
        try {
            setLoading(true);
            const response = await PostsAPI.deletePost(postToDelete._id);

            if (response.code === 200) {
                console.log("Post deleted successfully:", postToDelete);
                fetchPosts(pagination.page, pagination.limit);
            } else {
                console.error("Error deleting post:", response.message);
            }
        } catch (error) {
            console.error("Error deleting post:", error);
        } finally {
            setLoading(false);
            setShowDeleteDialog(false);
            setPostToDelete(null);
        }
    };

    const columns = [
        {
            title: "Image",
            key: "image",
            dataIndex: "image",
            render: (_, data) =>
                data.image ? (
                    <Image
                        width={50}
                        src={data.image.startsWith('http') ? data.image : `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${data.image}`}
                        alt={data.name}
                        style={{ borderRadius: "8px" }}
                        preview={true}
                    />
                ) : (
                    <Box width={50} height={50} bgcolor="#f0f0f0" borderRadius="8px" />
                ),
        },
        {
            title: "Title",
            key: "title",
            dataIndex: "title",
            render: (_, data) => (
                <Typography fontWeight={600}>{data.title}</Typography>
            ),
        },
        {
            title: "Content",
            key: "content",
            dataIndex: "content",
            render: (_, data) => (
                <Typography
                    variant="body2"
                    color="textSecondary"
                    component="div"
                    sx={{ wordBreak: "break-word" }}
                    dangerouslySetInnerHTML={{
                        __html:
                            data.content.length > 50
                                ? `${data.content.substring(0, 50)}...`
                                : data.content,
                    }}
                />
            ),
        },
        {
         title: "Created At",
         key: "createdAt",
         dataIndex: "createdAt",
         render:(_, data) =>(
            <Typography>
                {new Date(data.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                })}
            </Typography>
         )
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, data) => (
                <>
                    <IconButton
                        variant="outlined"
                        size="small"
                        onClick={() => handleEditPost(data)}
                    >
                        <EditIcon fontSize="small" sx={{ color: "#4fd1c5" }} />
                    </IconButton>
                    <IconButton
                        variant="outlined"
                        size="small"
                        onClick={() => handleDelete(data)}
                    >
                        <Delete fontSize="small" sx={{ color: "red" }} />
                    </IconButton>
                </>
            ),
        },
    ];

    return (
        <>
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography variant="h6" fontWeight={600}>
                    Posts
                </Typography>
                <Button
                    variant="contained"
                    sx={{ fontSize: "12px", fontWeight: 400 }}
                    onClick={() => setOpen(true)}
                >
                    Add Post
                </Button>
            </Box>

            {/* Table with pagination */}
            <GlobalTable
                rows={posts}
                columns={columns}
                isAction={false}
                isPaginate={true}
                loading={loading}
                noDataMessage="No posts found"
                page={pagination.page}
                totalPages={pagination.totalPages}
                rowsPerPage={pagination.limit}
                totalRows={pagination.total}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
            />

            <CreatePostModal
                open={open}
                onClose={() => setOpen(false)}
                onSubmit={(data) => {
                    console.log("Post created:", data);
                    fetchPosts(pagination.page, pagination.limit);
                    setOpen(false);
                }}
            />

            <EditPostModal
                open={showEditPost}
                onClose={() => setShowEditPost(false)}
                post={editPostState}
                onSubmit={(data) => {
                    console.log("Post updated:", data);
                    fetchPosts(pagination.page, pagination.limit);
                    setShowEditPost(false);
                }}
                InProgress={isEditingPost}
                setInProgress={(value) => setIsEditingPost(value)}
            />

            <ConfirmDialog
                open={showDeleteDialog}
                onClose={() => setShowDeleteDialog(false)}
                onConfirm={confirmDelete}
                title="Delete Post"
                description={`Are you sure you want to delete the post "${postToDelete?.title}"?`}
            />
        </>
    );
}

export default Post