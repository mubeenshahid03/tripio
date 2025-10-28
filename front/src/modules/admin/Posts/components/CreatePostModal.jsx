import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Grid,
  CircularProgress,
  FormHelperText
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import InputField from "../../../../components/InputField/InputField";
import FormSelect from "../../../../components/InputField/FormSelect";
import ImageUpload from "../../../../components/InputField/ImageUpload";
import Quil from '../../../../components/quill/Quil';
import { PostsAPI } from "../../../../axios";

const modules = {
  toolbar: [
    [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
    [{ size: [] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ 'list': 'ordered' }, { 'list': 'bullet' },
    { 'indent': '-1' }, { 'indent': '+1' }],
    ['link', 'image', 'video'],
    ['clean']
  ],
  clipboard: {
    matchVisual: false,
  }
}

const formats = [
  'header', 'font', 'size',
  'bold', 'italic', 'underline', 'strike', 'blockquote',
  'list', 'bullet', 'indent',
  'link', 'image', 'video'
];

const CreatePostModal = ({ open, onClose, onSubmit }) => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Post title is required"),
    content: Yup.string().required("Content is required"),
    image: Yup.mixed().required("Image is required")
  });

  const formik = useFormik({
    initialValues: {
      title: "",
      content: "",
      image: null,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("content", values.content);
      formData.append("image", image);
      try {
        PostsAPI.createPost(formData)
          .then((response) => {
            setLoading(false);
            if (response.code === 200) {
              onSubmit(response.data);
              formik.resetForm();
              setImage(null);
              onClose();
            } else {
              console.error("Error creating post:", response.message);
            }
          })
          .catch((error) => {
            console.error("Error creating post:", error);
            setLoading(false);
          });
      } catch (error) {
        console.log("Error creating post:", error);
        setLoading(false);

      }

    }
  });

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      disableEscapeKeyDown={loading}
    >
      <DialogTitle>Create Post</DialogTitle>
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
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12}>
                <Quil
                  value={formik.values.content}
                  onChange={(value) => formik.setFieldValue('content', value)}
                  modules={modules}
                  formats={formats}
                  placeholder="Write your post content..."
                />
                {formik.touched.content && formik.errors.content && (
                  <FormHelperText
                    sx={{
                      color: "#d92550",
                      pl: "5px",
                      fontSize: "11px"
                    }}
                  >
                    {formik.errors.content}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <ImageUpload
                  label="Post Image"
                  name="image"
                  state={formik.values.image}
                  onChange={(e) => {
                    setImage(e.target.files[0]);
                    formik.handleChange(e);
                  }}
                  error={formik.touched.image && formik.errors.image}
                  setState={(file) => formik.setFieldValue("image", file)}
                  required
                  disabled={loading}
                />
              </Grid>
            </Grid>
            <DialogActions sx={{ px: 0 }}>
              <Button onClick={handleClose} disabled={loading}>Cancel</Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={30} sx={{ color: "white" }} />
                ) : (
                  "Create Post"
                )}
              </Button>
            </DialogActions>
          </Box>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePostModal;