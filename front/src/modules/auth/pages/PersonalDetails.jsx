import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Button,
  FormControlLabel,
  RadioGroup,
  Radio,
  CircularProgress,
} from "@mui/material";
import * as yup from "yup";
import { useFormik } from "formik";
import { useNavigate, useLocation } from "react-router-dom";
import ImageUpload from "../../../components/InputField/ImageUpload";
import InputField from "../../../components/InputField/InputField";
import { AuthAPI } from "../../../axios";

const PersonalDetails = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const user_id = state?.user_id;
  const [image, setImage] = useState(null);

  const [inProgress, setInProgress] = useState(false);

  const validationSchema = yup.object().shape({
    location: yup.string().required("Location is required"),
    gender: yup.string().required("Gender is required"),
    image: yup
      .mixed()
      .required("Image is required")
  });

  const formik = useFormik({
    initialValues: {
      gender: "",
      location: "",
      image: null,
    },
    validationSchema,
    onSubmit: async (values) => {
      setInProgress(true);
      try {
        const formData = new FormData();
        formData.append("user_id", user_id);
        formData.append("gender", values.gender);
        formData.append("location", values.location);
        formData.append("image", image);

        const res = await AuthAPI.updateUser(formData);
        console.log(res, "res");
        if (res.code === 200) {
          navigate("/auth/login");
        }
      } catch (err) {
        console.error("Submit error:", err);
      } finally {
        setInProgress(false);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container sx={{ height: "100%" }}>
        <Grid
          item
          md={12}
          sm={12}
          xs={12}
          sx={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Container
            maxWidth="sm"
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              borderRadius: "12px",
              border: "1px solid",
              borderColor: "primary.grey",
              p: 5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                width: { md: "90%", xs: "100%" },
                marginX: "auto",
              }}
            >
              <Typography
                component="h3"
                variant="h3"
                sx={{
                  color: "#4fd1c5",
                  fontSize: "32px",
                  fontWeight: 600,
                  textAlign: "center",
                  pb: 1,
                }}
              >
                Personal Details
              </Typography>

              <Typography
                sx={{
                  color: "primary.black",
                  fontSize: "14px",
                  textAlign: "center",
                  pb: 3,
                }}
              >
                Enter your personal details to get started
              </Typography>

              {/* Gender */}
              <Box sx={{ mt: 2 }}>
                <Typography
                  sx={{
                    mb: "0.2rem",
                    color: "#000",
                    fontWeight: 500,
                    fontSize: "14px",
                  }}
                >
                  Gender
                </Typography>
                <RadioGroup
                  row
                  value={formik.values.gender}
                  onChange={(e) =>
                    formik.setFieldValue("gender", e.target.value)
                  }
                  name="gender"
                >
                  {["male", "female", "other"].map((option) => (
                    <FormControlLabel
                      key={option}
                      value={option}
                      control={<Radio sx={{ color: "#000" }} />}
                      label={option.charAt(0).toUpperCase() + option.slice(1)}
                      sx={{
                        backgroundColor: "#fff",
                        borderRadius: "8px",
                        px: 2,
                        py: 1,
                        mr: 2,
                      }}
                    />
                  ))}
                </RadioGroup>
                {formik.touched.gender && formik.errors.gender && (
                  <Typography color="error" fontSize={12} mt={0.5}>
                    {formik.errors.gender}
                  </Typography>
                )}
              </Box>

              <ImageUpload
                label="Upload Image"
                state={formik.values.image}
                onChange={(e) => {
                  setImage(e.target.files[0]);
                  formik.handleChange(e);
                }}
                error={formik.touched.image && formik.errors.image}
                setState={(file) => formik.setFieldValue("image", file)}
              />
              {formik.touched.image && formik.errors.image && (
                <Typography color="error" fontSize={12} mt={0.5}>
                  {formik.errors.image}
                </Typography>
              )}

              {/* Location Input */}
              <Box sx={{ paddingBottom: "1rem" }}>
                <InputField
                  label="Location"
                  placeholder="Your Location"
                  type="text"
                  name="location"
                  value={formik.values.location}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.location &&
                    formik.errors.location &&
                    formik.errors.location
                  }
                />
              </Box>

              {/* Buttons */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() => navigate("/auth/login")}
                >
                  Skip
                </Button>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 2, width: "100%" }}
                  type="submit"
                  disabled={inProgress}
                  disableElevation
                >
                  {inProgress ? (
                    <CircularProgress size={30} sx={{ color: "white" }} />
                  ) : (
                    "Submit"
                  )}
                </Button>
              </Box>
            </Box>
          </Container>
        </Grid>
      </Grid>
    </form>
  );
};

export default PersonalDetails;
