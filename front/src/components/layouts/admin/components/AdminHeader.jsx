import React from "react";
import { styled } from "@mui/material/styles";
import {
  AppBar as MuiAppBar,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  Toolbar,
  IconButton,
  Badge
} from "@mui/material";
import {
  Menu as MenuIcon,
  NotificationsNone as NotificationsNoneIcon,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { drawerWidth } from "../pages/AdminLayout";
//assets
import { Logo } from "../../../../assets/image";
//component
import AvatarMenu from "../../../menu/AvatarMenu";
//css
import "../styles/style.css";
import { NotificationAPI } from "../../../../axios";

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  boxShadow: "none",
  borderBottom: "1px solid #e4e4e8",
  backgroundColor: "#4fd1c5",
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: 0, // Reset margin for small screens
    [theme.breakpoints.up("lg")]: {
      marginLeft: drawerWidth,
      width: `calc(100% - ${drawerWidth}px)`,
      transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
      }),
    },
  }),
  ...(!open && {
    width: `100%`,
  }),
}));

function AdminHeader({
  open: sidebarOpen,
  navLinks,
  // user,
}) {
  const { user } = useSelector(({ auth }) => auth);
  const [notifications, setNotifications] = React.useState([]);
  const [unReadNotificationsCount, setUnReadNotificationsCount] = React.useState(0);
  // Mobile menu
  const [anchorEl, setAnchorEl] = React.useState(null);
  const openMenu = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  // Fetch notifications
  const fetchNotifications = React.useCallback(async () => {
    try {
      const response = await NotificationAPI.getNotifications();
      if (response && response?.code === 200) {
        const notifArr = Object.values(response.data).filter(item => typeof item === 'object' && item._id);
        setNotifications(notifArr);
        setUnReadNotificationsCount(response?.data?.unReadNotifiactionsCount || 0);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  }, []);

  React.useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Listen for push notifications and refresh notifications list
  React.useEffect(() => {
    // Dynamically import to avoid circular dependency if needed
    import('../../../../notifications/firebase').then(({ onMessageListener }) => {
      onMessageListener(() => {
        fetchNotifications();
      });
    });
  }, [fetchNotifications]);

  // Mark notification as read
  const handleNotificationRead = async (notifId) => {
    try {
      // Call API to mark as read (implement this in NotificationAPI)
      await NotificationAPI.markAsRead(notifId);
      setNotifications((prev) => prev.map(n => n._id === notifId ? { ...n, isRead: true } : n));
      setUnReadNotificationsCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      // handle error
    }
  };

  // Notification menu
  const [notificationAnchorEl, setNotificationAnchorEl] = React.useState(null);
  const handleNotificationClick = (event) => {
    setNotificationAnchorEl(event.currentTarget);
  };
  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    if (path) navigate(`/admin${path}`);
    handleCloseMenu();
  };

  const getTabActive = (tab) => {
    if (pathname.includes(`/admin${tab}`)) {
      return true;
    }
  };

  return (
    <AppBar position="absolute" open={sidebarOpen}>
      <Toolbar
        sx={{
          pr: { lg: "24px", xs: "5px" },
          display: "flex",
          justifyContent: {
            lg: sidebarOpen ? "end" : "space-between",
            xs: "space-between",
          },
        }}
      >
        <Box sx={{ display: "flex" }}>
          {/* =========== start display for xs screen =============== */}
          <IconButton
            id="basic-button"
            aria-controls={openMenu ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={openMenu ? "true" : undefined}
            onClick={handleClick}
            sx={{
              marginRight: "10px",
              display: { lg: "none", xs: "flex" },
            }}
          >
            <MenuIcon sx={{ color: "white" }} />
          </IconButton>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleCloseMenu}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
          >
            <List component="nav" sx={{}}>
              {navLinks.map((tab, i) => (
                <React.Fragment key={i}>
                  {tab.link && (
                    <ListItemButton
                      id={tab.id ? tab.id : ""}
                      className="appbar-menu-parent"
                      sx={{
                        mx: 2,
                        backgroundColor: getTabActive(tab.link) && "#836FFC",
                        "&:hover": {
                          backgroundColor: "#836FFC77",
                        },
                        "&:hover .sidebarIcon": {
                          color: "black",
                        },
                      }}
                      key={i}
                      onClick={() => {
                        handleNavigate(tab.link);
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          marginLeft: "0.3rem",
                          marginRight: "0.5rem",
                          minWidth: "max-content",
                          color: "black"
                        }}
                      >
                        {typeof tab.icon === "string" ? (
                          <Box
                            component={"img"}
                            src={tab.icon}
                            sx={{
                              width: "24px",
                              height: "24px",
                              color: "black",
                              filter:
                                getTabActive(tab.link) ? "black" : "white",
                            }}
                            alt={"icon"}
                          />
                        ) : (
                          <tab.icon
                            className="sidebarIcon"
                            sx={{
                              color: getTabActive(tab.link) ? "white" : "black",
                            }}
                          />
                        )}
                      </ListItemIcon>
                      <ListItemText>
                        <Box
                          component="span"
                          className="list-item-label"
                          sx={{
                            color: getTabActive(tab.link) && "white",
                            fontWeight: getTabActive(tab.link) && 600,
                          }}
                        >
                          {tab.title}
                        </Box>
                      </ListItemText>
                    </ListItemButton>
                  )}
                </React.Fragment>
              ))}
            </List>
          </Menu>

        </Box>
        {/* =========== end display for xs screen =============== */}
        {/* Notification Icon and Menu */}
        <Box sx={{ display: "flex", alignItems: "center", }}>
          <IconButton
            id="notification-button"
            aria-controls={Boolean(notificationAnchorEl) ? "notification-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={Boolean(notificationAnchorEl) ? "true" : undefined}
            onClick={handleNotificationClick}
            sx={{ color: "black"}}
          >
            <Badge badgeContent={unReadNotificationsCount} color="error" overlap="circular" sx={{ '& .MuiBadge-badge': { fontSize: 12, height: 20, minWidth: 20 } }}>
              <NotificationsNoneIcon />
            </Badge>
          </IconButton>
          <Menu
            id="notification-menu"
            anchorEl={notificationAnchorEl}
            open={Boolean(notificationAnchorEl)}
            onClose={handleNotificationClose}
            MenuListProps={{
              "aria-labelledby": "notification-button",
              sx: { width: 320, p: 0 }
            }}
            PaperProps={{
              sx: { mt: 1, borderRadius: 2, boxShadow: 3, p: 0 }
            }}
          >
            <Box sx={{ p: 2, borderBottom: "1px solid #eee", fontWeight: 600, fontSize: 18 }}>
              Notifications
            </Box>
            <List sx={{ p: 0, maxHeight: 350, overflow: 'auto' }}>
              {notifications.length === 0 && (
                <Box sx={{ p: 2, color: '#888', textAlign: 'center' }}>No notifications</Box>
              )}
              {notifications.map((notif, idx) => (
                <ListItemButton
                  key={notif._id}
                  sx={{ alignItems: "flex-start", py: 1.5, px: 2, borderBottom: idx !== notifications.length - 1 ? "1px solid #f0f0f0" : "none", backgroundColor: notif.isRead ? '#fff' : '#e6f7f6' }}
                  onClick={notif.isRead ? undefined : () => handleNotificationRead(notif._id)}
                  disabled={notif.isRead}
                >
                  <ListItemIcon sx={{ minWidth: 36, mt: 0.5 }}>
                    <NotificationsNoneIcon fontSize="small" sx={{ color: notif.isRead ? "#bdbdbd" : "#4fd1c5" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={<Box sx={{ fontWeight: notif.isRead ? 400 : 600, color: notif.isRead ? "#888" : "#333" }}>{notif.title}</Box>}
                    secondary={<Box sx={{ fontSize: 12, color: notif.isRead ? "#bbb" : "#888" }}>{notif.body}</Box>}
                  />
                </ListItemButton>
              ))}
            </List>
          </Menu>
        </Box>
        <AvatarMenu
          name={`${user?.userObject?.firstName} ${user?.userObject?.lastName}`}
          role={user?.role?.name}
        />
      </Toolbar>
    </AppBar>
  );
}

export default AdminHeader;
