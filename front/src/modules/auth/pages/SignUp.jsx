import React, { useState } from "react";
import {
  InputAdornment,
  Container,
  Typography,
  Box,
  Grid,
  Button,
  CircularProgress,
  FormControlLabel,
  Checkbox,
  Switch,
} from "@mui/material";
import { VisibilityOutlined, VisibilityOffOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import InputField from "../../../components/InputField/InputField";
import DatePickerField from "../../../components/DatePicker/DatePickerField";
import * as yup from "yup";
import { useFormik } from "formik";
import { AuthAPI } from "../../../axios";
import { setLoading, setUser } from "../../../features/authSlice";

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [passVisible, setPassVisible] = useState(false);
  const [InProgress, setInProgress] = useState(false);

  const initialValues = { email: "", password: "", name: "", birth: "" };

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Invalid email address")
      .required("Email is required"),
    password: yup.string().required("Password is required"),
    name: yup.string().required("Name is Required"),
    birth: yup.string().required("Date of Birth is Required"),
  });

  const onSubmit = (values) => {
    setInProgress(true);
    dispatch(setLoading(true));
    AuthAPI.signUp(values)
      .then((res) => {
        console.log(res, 'res');

        setInProgress(false);
        if (res.code == 200) {
          navigate("/auth/interest", { state: { user_id: res?.data?.userObject?.id } })
        } else {
          setInProgress(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setInProgress(false);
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
              flexFlow: "column",
              width: { md: "90%", xs: "100%" },
              marginX: "auto",
              justifyContent: "center",
            }}
          >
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
                  textAlign: "center",
                }}
              >
                Welcome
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
                  textAlign: "center",
                }}
              >
                Enter your Details to sign Up and enjoy
              </Typography>
            </Box>
            <form
              style={{ width: "100% !important" }}
              onSubmit={formik.handleSubmit}
            >
              {" "}
              <Box sx={{ paddingBottom: "1rem" }}>
                <InputField
                  label="Name"
                  placeholder="Your Name"
                  type="text"
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.name &&
                    formik.errors.name &&
                    formik.errors.name
                  }
                />
              </Box>

              <Box sx={{ paddingBottom: "1rem" }}>
                <InputField
                  label="Email"
                  placeholder="Your email address"
                  type="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.email &&
                    formik.errors.email &&
                    formik.errors.email
                  }
                />
              </Box>
              <Box sx={{ paddingBottom: "1rem" }}>
                <DatePickerField
                  label="Birth Date"
                  name="birth"
                  value={formik.values.birth}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.birth &&
                    formik.errors.birth &&
                    formik.errors.birth
                  }
                />
              </Box>

              <Box sx={{ paddingBottom: "1rem" }}>
                <InputField
                  label="Password"
                  name="password"
                  placeholder="Your password"
                  type={passVisible ? "text" : "password"}
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.password &&
                    formik.errors.password &&
                    formik.errors.password
                  }
                  endAdornment={
                    <InputAdornment
                      position="end"
                      sx={{ paddingRight: "0.5rem" }}
                    >
                      {passVisible ? (
                        <VisibilityOffOutlined
                          onClick={() => setPassVisible(false)}
                          sx={{ color: "primary.grey", cursor: "pointer" }}
                        />
                      ) : (
                        <VisibilityOutlined
                          onClick={() => setPassVisible(true)}
                          sx={{ color: "primary.grey", cursor: "pointer" }}
                        />
                      )}
                    </InputAdornment>
                  }
                />
              </Box>
              <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
                <Typography
                  component="p"
                  onClick={() => navigate("/auth/forget-password")}
                  sx={{
                    color: "primary.main",
                    fontSize: "15px",
                    ":hover": {
                      cursor: "pointer",
                      color: "primary.main",
                    },
                  }}
                >
                  Forgot Password?
                </Typography>
              </Box>

              <Button
                variant="contained"
                disableElevation={true}
                fullWidth={true}
                disabled={InProgress}
                type="submit"
                sx={{
                  width: '100%'
                }}
              >
                {InProgress ? (
                  <CircularProgress size={30} sx={{ color: "white" }} />
                ) : (
                  "SIGN Up"
                )}
              </Button>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingTop: "1.5rem",
                }}
              >
                <Typography component="p" sx={{ fontSize: "15px" }}>
                  {"Already have an account? "}
                  <Typography
                    component="span"
                    onClick={() => navigate("/auth/login")}
                    sx={{
                      color: "primary.main",
                      fontWeight: 500,
                      ":hover": {
                        cursor: "pointer",
                      },
                    }}
                  >
                    Sign in!
                  </Typography>
                </Typography>
              </Box>
            </form>
          </Box>
        </Container>
      </Grid>
    </Grid>
  );
};

export default SignUp;
