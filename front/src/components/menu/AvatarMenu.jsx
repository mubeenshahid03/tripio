import * as React from "react";
import { styled } from "@mui/material/styles";
import {
  Avatar,
  Button,
  Menu,
  Box,
  MenuItem,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import { LogoutRounded as LogoutRoundedIcon } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SettingsSuggestOutlinedIcon from '@mui/icons-material/SettingsSuggestOutlined';
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../features/authSlice";
import { MessageCircle } from 'lucide-react';

const Container = styled("div")({
  display: "flex",
  alignItems: "center",
});

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    minWidth: 150,
    color: "#252526",
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: "14px",
        color: "#252526",
        marginRight: "0.3rem",
      },
      "&:hover": {
        backgroundColor: "transparent",
      },
      "&:active": {
        backgroundColor: "#9F9F9F55",
      },
    },
  },
}));

export default function AdminMenu() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { user } = useSelector(({ auth }) => auth);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSignOut = () => {
    localStorage.clear();
    dispatch(setUser(null));
    setAnchorEl(null);
  };

  console.log(user);


  return (
    <Container>
      <Box>
        <Button
          variant="outlined-blue-black"
          color="primary"
          onClick={() => {
            navigate("/chat/all");
          }}
        >
          {/* Messenger icon from lucide-react */}
          <MessageCircle size={24} />
        </Button>
        <Button
          id="custom-menu-button"
          aria-controls={open ? "custom-menu-body" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          disableRipple={true}
          disableTouchRipple={true}
          disableFocusRipple={true}
          variant="transparent-menu-btn"
          disableElevation
          onClick={handleClick}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "auto 1fr auto",
              alignItems: "center",
              padding: "0.75rem 1rem",
            }}
          >
            <Avatar
              alt={(user?.name || "User Name").toUpperCase()}
              src={`${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${user?.image}` || "https://via.placeholder.com/150"}
              sx={{ width: 48, height: 48 }}
            />
            <Box>

            </Box>
            <Box>
              <IconButton sx={{ color: "#000" }}>
                <KeyboardArrowDownIcon sx={{ color: "#000" }} />
              </IconButton>
            </Box>
          </Box>
        </Button>
        <StyledMenu
          id="custom-menu-body"
          MenuListProps={{
            "aria-labelledby": "custom-menu-button",
          }}
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
        >
          <MenuItem onClick={(() => {
            navigate("/admin/profile");
            handleClose();
          })} disableRipple>
            <SettingsSuggestOutlinedIcon />
            Setting
          </MenuItem>
          <MenuItem onClick={handleSignOut} disableRipple>
            <LogoutRoundedIcon />
            Sign out
          </MenuItem>
        </StyledMenu>
      </Box>
    </Container>
  );
}
