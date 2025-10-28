import React, { useState, useRef } from "react";
import {
  Box,
  CircularProgress,
  Typography,
  FormHelperText,
} from "@mui/material";
import { UploadFileRounded as UploadFileRoundedIcon } from "@mui/icons-material";
import imageCompression from "browser-image-compression";

const ImageUpload = ({ state, setState, label, error, required, onChange, image }) => {
  const fileRef = useRef();
  const [InProgress, setInProgress] = useState(false);

  const compressImage = async (file) => {
    const options = {
      maxSizeMB: 0.5,
      maxWidthOrHeight: 300,
      useWebWorker: true,
    };

    try {
      const compressedFile = await imageCompression(file, options);
      return compressedFile;
    } catch (error) {
      console.error(error);
      return file;
    }
  };

  const handleFileChange = (e) => {
    setInProgress(true);
    let file = e.target.files[0];
    if (file) {
      onChange && onChange(e); // Call the onChange prop with the event
      compressImage(file)
        .then((res) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            setState({
              data: res,
              base64: e.target.result,
            });
            setInProgress(false);
          };
          reader.readAsDataURL(res);
        })
        .catch((err) => {
          console.log(err);
          setInProgress(false);
        });
    } else {
      setInProgress(false);
    }
  };

  return (
    <Box width="100%">
      {label && (
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 500,
            mb: 1,
            color: "#000",
          }}
        >
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </Typography>
      )}

      <Box
        sx={{
          display: "flex",
          flexFlow: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "140px",
          maxHeight: "140px",
          border: error
            ? "1px solid red"
            : !state?.base64 && !image
            ? "1px dashed #8f8fa7"
            : "none",
          my: 2,
          borderRadius: "12px",
          position: "relative",
          cursor: "pointer",
          overflow: "hidden",
        }}
      >
        {InProgress ? (
          <CircularProgress size={30} sx={{ color: "#836FFC" }} />
        ) : state?.base64 || image ? (
          <img
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "34px",
            }}
            src={state?.base64 || image}
            alt="preview"
          />
        ) : (
          <>
            <UploadFileRoundedIcon sx={{ color: "#8f8fa7", fontSize: '50px' }} />
          </>
        )}

        <Box
          ref={fileRef}
          onChange={handleFileChange}
          component="input"
          type="file"
          accept=".png, .jpg, .jpeg"
          disabled={InProgress}
          sx={{
            width: "100%",
            height: "100%",
            position: "absolute",
            opacity: 0,
            cursor: "pointer",
          }}
        />
      </Box>

      {error && (
        <FormHelperText sx={{ color: "red", ml: 1 }}>{error}</FormHelperText>
      )}
    </Box>
  );
};

export default ImageUpload;
