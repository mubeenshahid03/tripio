import React, { useState, useRef } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { Button, Box, Avatar, CircularProgress, IconButton } from "@mui/material";
import { UserAPI } from "../../../../axios";
import InputField from "../../../../components/InputField/InputField";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../../../../features/authSlice";

const UpdateProfile = () => {
    const dispatch = useDispatch();
    const [inProgress, setInProgress] = useState(false);
    const [profileImage, setProfileImage] = useState(null);
    const [profileImageFile, setProfileImageFile] = useState(null);
    const fileInputRef = useRef(null);
    const user = useSelector((state) => state.auth.user);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImageFile(file); // store file object
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const formik = useFormik({
        initialValues: {
            name: user?.name || "",
            email: user?.email || "",
            gender: user?.gender || "",
            location: user?.location || "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Name is required"),
            email: yup
                .string()
                .email("Invalid email address")
                .required("Email is required"),
            gender: yup.string().required("Gender is required"),
            location: yup.string().required("Location is required"),
        }),
        onSubmit: (values) => {
            setInProgress(true);
            const formData = new FormData();
            formData.append("name", values.name);
            formData.append("email", values.email);
            formData.append("gender", values.gender);
            formData.append("location", values.location);
            if (profileImageFile) {
                formData.append("image", profileImageFile);
            }
            UserAPI.updateUserProfile(formData)
                .then((response) => {
                    if (response.code === 200) {
                        dispatch(setUser(response.data));
                    }
                    setInProgress(false);
                })
                .catch((error) => {
                    setInProgress(false);
                });
        },
    });

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                p: 3,
            }}
        >
            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                <Avatar
                    alt="Profile Image"
                    src={profileImage || `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${user?.image}`}
                    sx={{ width: 100, height: 100, mb: 2 }}
                />
                <IconButton
                    color="primary"
                    aria-label="upload picture"
                    component="label"
                    sx={{
                        position: 'absolute',
                        bottom: 10,
                        right: 0,
                        backgroundColor: 'primary.dark',
                        '&:hover': {
                            backgroundColor: 'primary.dark',
                        }
                    }}
                >
                    <input
                        hidden
                        accept="image/*"
                        type="file"
                        onChange={handleImageChange}
                        ref={fileInputRef}
                    />
                    <CameraAltIcon fontSize="small" sx={{ color: 'white' }} />
                </IconButton>
            </Box>
            <form
                onSubmit={formik.handleSubmit}
                style={{
                    width: "100%",
                    maxWidth: 400,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    gap: 4,
                }}
            >
                <InputField
                    fullWidth
                    id="name"
                    name="name"
                    label="Name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    error={formik.touched.name && formik.errors.name}
                    helperText={formik.touched.name && formik.errors.name}
                    margin="normal"
                />
                <InputField
                    fullWidth
                    id="email"
                    name="email"
                    label="Email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    error={formik.touched.email && formik.errors.email}
                    helperText={formik.touched.email && formik.errors.email}
                    margin="normal"
                    disabled
                />
                <InputField
                    fullWidth
                    id="gender"
                    name="gender"
                    label="Gender"
                    value={formik.values.gender}
                    onChange={formik.handleChange}
                    error={formik.touched.gender && formik.errors.gender}
                    helperText={formik.touched.gender && formik.errors.gender}
                    margin="normal"
                />
                <InputField
                    fullWidth
                    id="location"
                    name="location"
                    label="Location"
                    value={formik.values.location}
                    onChange={formik.handleChange}
                    error={formik.touched.location && formik.errors.location}
                    helperText={formik.touched.location && formik.errors.location}
                    margin="normal"
                />
                <Button
                    color="primary"
                    variant="contained"
                    fullWidth
                    type="submit"
                    disabled={inProgress}
                    sx={{
                        width: "100%",
                        mt: 2
                    }}
                >
                    {inProgress ? <CircularProgress size={24} /> : "Update Profile"}
                </Button>
            </form>
        </Box>
    );
};

export default UpdateProfile;
