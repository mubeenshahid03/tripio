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
import { GroupsAPI } from "../../../../axios";
import Quil from '../../../../components/quill/Quil';

const EditGroupModal = ({
  open,
  onClose,
  onSubmit,
  group = {},
  InProgress = false,
  setInProgress = () => { }
}) => {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  useEffect(() => {
    if (group && group.image) {
      setImage(group.image);
    } else {
      setImage(null);
    }
  }, [group]);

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
    enableReinitialize: true,
    initialValues: {
      name: group?.name || "",
      about: group?.about || "",
      interests: Array.isArray(group?.interests) ? group?.interests.join(", ") : (group?.interests || ""),
      age: group?.age || "",
      gender: group?.gender || "",
      image: group?.image || null,
    },
    validationSchema,
    onSubmit: async (values) => {
      setInProgress(true);
      try {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("about", values.about);
        formData.append("interests", values.interests);
        formData.append("age", values.age);
        formData.append("gender", values.gender);
        if (file) {
          console.log(file)
          formData.append("image", file);
        }
        // Call updateGroup API
        const res = await GroupsAPI.updateGroup(group._id, formData);
        if (onSubmit) onSubmit(res);
        onClose();
      } catch (err) {
        // Optionally handle error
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
      <DialogTitle>Edit Group</DialogTitle>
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
                  disabled={InProgress}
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
                  disabled={InProgress}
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
                  disabled={InProgress}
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
                  disabled={InProgress}
                />
              </Grid>
              <Grid item xs={12}>
                <Quil
                  value={formik.values.about}
                  onChange={(content) => formik.setFieldValue('about', content)}
                  modules={{ toolbar: true }}
                  formats={['bold', 'italic', 'underline', 'strike', 'list', 'bullet', 'link']}
                  placeholder="Write about the group..."
                />
              </Grid>
              <Grid item xs={12}>
                <ImageUpload
                  label="Group Image"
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
                  "Update Group"
                )}
              </Button>
            </DialogActions>
          </Box>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditGroupModal;
