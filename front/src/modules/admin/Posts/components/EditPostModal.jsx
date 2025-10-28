import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Grid,
  CircularProgress
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import InputField from "../../../../components/InputField/InputField";
import FormSelect from "../../../../components/InputField/FormSelect";
import ImageUpload from "../../../../components/InputField/ImageUpload";
import { PostsAPI } from "../../../../axios";
import Quil from '../../../../components/quill/Quil';

const EditPostModal = ({
  open,
  onClose,
  onSubmit,
  post = {},
  InProgress = false,
  setInProgress = () => { }
}) => {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  useEffect(() => {
    if (post && post.image) {
      setImage(post.image);
    } else {
      setImage(null);
    }
  }, [post]);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Post title is required"),
    content: Yup.string().required("Content is required"),
    image: Yup.mixed().required("Image is required")
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: post?.title || "",
      content: post?.content || "",
      image: post?.image || null,
    },
    validationSchema,
    onSubmit: async (values) => {
      setInProgress(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("content", values.content);
        if (file) {
          formData.append("image", file);
        }
        const res = await PostsAPI.updatePost(post._id, formData);
        if (res.code == 200) {
          if (onSubmit) onSubmit(res.data); 
        }
      } catch (err) {
        console.error("Error updating post:", err);
        if (onSubmit) onSubmit(null, err);
      } finally {
        setInProgress(false);
      }
    }
  });

  const handleClose = () => {
    if (!InProgress) {
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md" disableEscapeKeyDown={InProgress}>
      <DialogTitle>Edit Post</DialogTitle>
      <DialogContent dividers>
        <form onSubmit={formik.handleSubmit}>
          <Box display="flex" flexDirection="column" gap={2}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={12}>
                <InputField
                  label="Post Title"
                  name="title"
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  error={formik.touched.title && formik.errors.title}
                  required
                  disabled={InProgress}
                />
              </Grid>
              <Grid item xs={12}>
                <Quil
                  value={formik.values.content}
                  onChange={(content) => formik.setFieldValue('content', content)}
                  modules={{ toolbar: true }}
                  formats={['bold', 'italic', 'underline', 'strike', 'list', 'bullet', 'link']}
                  placeholder="Write the post content..."
                />
              </Grid>
              <Grid item xs={12}>
                <ImageUpload
                  label="Post Image"
                  name="image"
                  state={image}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setFile(e.target.files[0]);
                      formik.setFieldValue("image", e.target.files[0]);
                    }
                  }}
                  error={formik.touched.image && formik.errors.image}
                  setState={(file) => {
                    setImage(file);
                    formik.setFieldValue("image", file);
                  }}
                  required
                  disabled={InProgress}
                />
              </Grid>
            </Grid>
            <DialogActions sx={{ px: 0 }}>
              <Button onClick={handleClose} disabled={InProgress}>Cancel</Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={InProgress}
              >
                {InProgress ? (
                  <CircularProgress size={30} sx={{ color: "white" }} />
                ) : (
                  "Update Post"
                )}
              </Button>
            </DialogActions>
          </Box>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditPostModal;