import React, { useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { Button, Box, CircularProgress, InputAdornment } from "@mui/material";
import InputField from "../../../../components/InputField/InputField";
import { UserAPI } from "../../../../axios";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import IconButton from "@mui/material/IconButton";

const UpdatePassword = () => {
    const [inProgress, setInProgress] = useState(false);
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showRepeatNewPassword, setShowRepeatNewPassword] = useState(false);

    const formik = useFormik({
        initialValues: { oldPassword: "", newPassword: "", repeatNewPassword: "" },
        validationSchema: yup.object({
            oldPassword: yup.string().required("Old password is required"),
            newPassword: yup
                .string()
                .required("New password is required")
                .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/, "Password must contain at least one uppercase letter, one lowercase letter, one number, one special character, and be at least 6 characters long"),
            repeatNewPassword: yup
                .string()
                .oneOf([yup.ref("newPassword"), null], "Passwords must match")
                .required("Repeat new password is required"),
        }),
        onSubmit: (values) => {
            setInProgress(true);
            UserAPI.updateUserPassword(values)
                .then((response) => {
                    if(response?.code === 200) {
                        formik.resetForm();
                    }
                    setInProgress(false);
                })
                .catch((error) => {
                    console.error("Error updating password", error);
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
            <form
                onSubmit={formik.handleSubmit}
                style={{ width: "100%", maxWidth: 400, display: "flex", flexDirection: "column", alignItems: "start", gap: 4 }}
            >
                <InputField
                    fullWidth
                    id="oldPassword"
                    name="oldPassword"
                    label="Old Password"
                    type={showOldPassword ? "text" : "password"}
                    value={formik.values.oldPassword}
                    onChange={formik.handleChange}
                    error={formik.touched.oldPassword && formik.errors.oldPassword}
                    margin="normal"
                    endAdornment={
                        <InputAdornment
                            position="end"
                            sx={{ paddingRight: "0.5rem" }}
                        >
                            {showOldPassword ? (
                                <VisibilityOff
                                    onClick={() => setShowOldPassword(false)}
                                    sx={{ color: "primary.grey", cursor: "pointer" }}
                                />
                            ) : (
                                <Visibility
                                    onClick={() => setShowOldPassword(true)}
                                    sx={{ color: "primary.grey", cursor: "pointer" }}
                                />
                            )}
                        </InputAdornment>
                    }
                />
                <InputField
                    fullWidth
                    id="newPassword"
                    name="newPassword"
                    label="New Password"
                    type={showNewPassword ? "text" : "password"}
                    value={formik.values.newPassword}
                    onChange={formik.handleChange}
                    error={formik.touched.newPassword && formik.errors.newPassword}
                    margin="normal"
                    endAdornment={
                        <InputAdornment
                            position="end"
                            sx={{ paddingRight: "0.5rem" }}
                        >
                            {showNewPassword ? (
                                <VisibilityOff
                                    onClick={() => setShowNewPassword(false)}
                                    sx={{ color: "primary.grey", cursor: "pointer" }}
                                />
                            ) : (
                                <Visibility
                                    onClick={() => setShowNewPassword(true)}
                                    sx={{ color: "primary.grey", cursor: "pointer" }}
                                />
                            )}
                        </InputAdornment>
                    }
                />
                <InputField
                    fullWidth
                    id="repeatNewPassword"
                    name="repeatNewPassword"
                    label="Repeat New Password"
                    type={showRepeatNewPassword ? "text" : "password"}
                    value={formik.values.repeatNewPassword}
                    onChange={formik.handleChange}
                    error={
                        formik.touched.repeatNewPassword && formik.errors.repeatNewPassword
                    }
                    helperText={
                        formik.touched.repeatNewPassword && formik.errors.repeatNewPassword
                    }
                    margin="normal"
                    endAdornment={
                        <InputAdornment
                            position="end"
                            sx={{ paddingRight: "0.5rem" }}
                        >
                            {showRepeatNewPassword ? (
                                <VisibilityOff
                                    onClick={() => setShowRepeatNewPassword(false)}
                                    sx={{ color: "primary.grey", cursor: "pointer" }}
                                />
                            ) : (
                                <Visibility
                                    onClick={() => setShowRepeatNewPassword(true)}
                                    sx={{ color: "primary.grey", cursor: "pointer" }}
                                />
                            )}
                        </InputAdornment>
                    }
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
                    {inProgress ? <CircularProgress size={24} /> : "Update Password"}
                </Button>
            </form>
        </Box>
    );
};

export default UpdatePassword;
