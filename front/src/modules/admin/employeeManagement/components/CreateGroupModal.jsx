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
import { GroupsAPI } from "../../../../axios";
import Quil from '../../../../components/quill/Quil';
import { Typography } from "antd";

const modules = {
  toolbar: [
    [{ 'header': '1'}, {'header': '2'}, { 'font': [] }],
    [{size: []}],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{'list': 'ordered'}, {'list': 'bullet'}, 
     {'indent': '-1'}, {'indent': '+1'}],
    ['link', 'image', 'video'],
    ['clean']                                        
  ],
  clipboard: {
    // toggle to add extra line breaks when pasting HTML:
    matchVisual: false,
  }
}

const formats = [
  'header', 'font', 'size',
  'bold', 'italic', 'underline', 'strike', 'blockquote',
  'list', 'bullet', 'indent',
  'link', 'image', 'video'
];

const CreateGroupModal = ({ open, onClose, onSubmit }) => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Group name is required"),
    about: Yup.string().required("Description is required"),
    interests: Yup.string().required("At least one interest is required"),
    age: Yup.string().required("Age preference is required"),
    gender: Yup.string().required("Gender preference is required"),
    image: Yup.mixed().required("Image is required")
  });

  const genderOptions = [
    { label: "Any", value: "Any" },
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
  ];

  const formik = useFormik({
    initialValues: {
      name: "",
      about: "",
      interests: "",
      age: "",
      gender: "",
      image: null,
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      GroupsAPI.createGroup({ ...values, image: image })
        .then((response) => {
          if (response.code === 200) {
            formik.resetForm();
            setImage(null);
            onSubmit({ ...values, image: image });
            onClose();
          }
        })
        .catch((error) => {
          console.error("Error creating group:", error);
        })
        .finally(() => {
          setLoading(false);
        });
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
      <DialogTitle>Create Group</DialogTitle>
      <DialogContent dividers>
        <form onSubmit={formik.handleSubmit}>
          <Box display="flex" flexDirection="column" gap={2}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <InputField
                  label="Group Name"
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  error={formik.touched.name && formik.errors.name}
                  required
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <InputField
                  label="Interests (comma separated)"
                  name="interests"
                  value={formik.values.interests}
                  onChange={formik.handleChange}
                  error={formik.touched.interests && formik.errors.interests}
                  required
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <InputField
                  label="Age Preference"
                  name="age"
                  value={formik.values.age}
                  onChange={formik.handleChange}
                  error={formik.touched.age && formik.errors.age}
                  required
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormSelect
                  label="Gender Preference"
                  name="gender"
                  value={formik.values.gender}
                  onChange={formik.handleChange}
                  options={genderOptions}
                  error={formik.touched.gender && formik.errors.gender}
                  required
                  placeholder="Select gender"
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12}>
                <Quil
                  value={formik.values.about}
                  onChange={(value) => formik.setFieldValue('about', value)}
                  modules={modules}
                  formats={formats}
                  placeholder="Write about your group..."
                />
                {formik.touched.about && formik.errors.about && (
                 <FormHelperText
                 sx={{
                   color: "#d92550",
                   pl: "5px",
                   fontSize: "11px"
                 }}
               >
                 {formik.errors.about}
               </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <ImageUpload
                  label="Group Image"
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
                  "Create Group"
                )}
              </Button>
            </DialogActions>
          </Box>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateGroupModal;
