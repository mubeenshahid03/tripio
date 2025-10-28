import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
//assets
import { AuthLoginBG } from "../../../assets/image";
//components
import InputField from "../../../components/InputField/InputField";
//formik and validations
import * as yup from "yup";
import { useFormik } from "formik";
//APIs
import { AuthAPI } from "../../../axios";

const verifyCode = () => {
  const navigate = useNavigate();

  // State to manage form data
  const [inProgress, setInProgress] = useState(false);

  // initial values
  const initialValues = { SecurityCode: "" };

  // validation schema
  const validationSchema = yup.object().shape({
    verification_code: yup
      .string()
      .required("Verification Code is required"),
  });

  // Handle form submission
  const onSubmit = (values) => {
    setInProgress(true);
    AuthAPI.verification_code({verification_code: values.verification_code,}
    )
      .then((res) => {
        console.log(res);
        if (res.code == 200) {
          setInProgress(false);
          console.log(res);
          Cookies.set("userId", res.data.userObject);
          navigate("/auth/set-password");
        } else {
          setInProgress(false);
        }
      })
      .catch((err) => {
        setInProgress(false);
        console.log(err);
      });
  };

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  return (
    <Grid container sx={{ height: "100%" }}>
      <Grid
        item
        md={12}
        sm={12}
        xs={12}
        sx={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Container
          maxWidth="sm"
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderRadius: '12px',
            border: '1px solid',
            borderColor: 'primary.grey',
            p: 5
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexFlow: "column",
              width: { md: "90%", xs: "100%" },
              marginX: "auto",
              justifyContent: "center",
            }}
          >
            {/* ======= Form Header ======= */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.8rem",
                paddingBottom: "1rem",
              }}
            >
              <Typography
                component="h3"
                variant="h3"
                sx={{
                  color: "#4fd1c5",
                  fontSize: "32px",
                  fontWeight: 600,
                }}
              >
                Forget Password
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.8rem",
                paddingBottom: "3rem",
              }}
            >
              <Typography
                sx={{
                  color: "primary.black",
                  fontSize: "14px",
                }}
              >
                Enter your email and password to sign in
              </Typography>
            </Box>
            <form
              style={{ width: "100% !important" }}
              onSubmit={formik.handleSubmit}
            >
              {/* ======= Email Input ======= */}
              <Box sx={{ paddingBottom: "1rem" }}>
                <InputField
                  label="Enter Code"
                  placeholder="Security Code"
                  name="verification_code"
                  value={formik.values.verification_code}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.verification_code &&
                    formik.errors.verification_code &&
                    formik.errors.verification_code
                  }
                />
              </Box>
              {/* ======= Submit Button ======= */}
              <Button
                variant="contained"
                disableElevation={true}
                fullWidth={true}
                disabled={inProgress}
                type="submit"
                sx={{
                  width: "100%",
                }}
              >
                {inProgress ? (
                  <CircularProgress size={30} sx={{ color: "white" }} />
                ) : (
                  "RESET PASSWORD"
                )}
              </Button>
            </form>
          </Box>
        </Container>
      </Grid>
    </Grid>
  );
};

export default verifyCode;
