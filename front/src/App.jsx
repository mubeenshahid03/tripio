import React, { useEffect, useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import { NotificationAPI } from "./axios";
import { requestPermissionAndToken, onMessageListener } from "./notifications/firebase";

// components
import WebTheme from "./themes/WebTheme";
import Root from "./routes/Root";
// APIs
import { AuthAPI } from "./axios";
// actions
import { setUser, setRefetch, setLoading } from "./features/authSlice";

function App() {
  const [checked, setChecked] = useState(true);
  const [_id, set_id] = useState(null);
  const { user, refetch, isLoading } = useSelector(({ auth }) => auth);

  const dispatch = useDispatch();

  useEffect(() => {
    requestPermissionAndToken().then((token) => {
      console.log("FCM Token:", token);
      NotificationAPI.registerDevice(token)
        .then((res) => {
          console.log("Device registered successfully:", res);
        })
        .catch((err) => {
          console.error("Error registering device:", err);
        })
    });

    onMessageListener((payload) => {
      console.log("onMessage payload received:", payload);
      if (Notification.permission === "granted") {
        try {
          new Notification(payload?.notification?.title || 'Notification', {
            body: payload?.notification?.body || '',
            icon: "/logo192.png"
          });
        } catch (e) {
          console.error("Notification error:", e);
        }
      } else {
        console.warn("Notification permission not granted.");
      }
    });
  }, []);

  useEffect(() => {
    if (user) {
      const id = user.id;
      set_id(id);
    }
  }, [user]);

  useEffect(() => {
    if (!refetch && !user && !isLoading) {
      dispatch(setLoading(true));
      let token = localStorage.getItem("accessToken");
      if (token) {
        AuthAPI.getUserProfile(_id)
          .then((res) => {
            console.log(res, "res");
            console.log("User profile fetched successfully");

            if (res?.code == 200) {
              dispatch(setLoading(false));
              console.log(res);
              dispatch(setUser(res?.data?.userObject));
              setChecked(true);
            }
          })
          .catch((err) => {
            dispatch(setLoading(false));
            console.log(err);
            dispatch(setUser(null));
            setChecked(true);
          });
        setChecked(true);
      } else {
        dispatch(setLoading(false));
        console.log("no token found");
        dispatch(setUser(null));
        setChecked(true);
      }
    }
  }, []);

  useEffect(() => {
    if (refetch && !isLoading) {
      dispatch(setLoading(true));
      let token = localStorage.getItem("accessToken");
      if (token) {
        AuthAPI.getUserProfile(_id)
          .then((res) => {
            if (res?.code == 200) {
              dispatch(setLoading(false));
              console.log(res);
              dispatch(setRefetch(false));
              dispatch(setUser(res?.data?.userObject));
              setChecked(true);
            }
          })
          .catch((err) => {
            dispatch(setLoading(false));
            console.log(err);
            dispatch(setRefetch(false));
            dispatch(setUser(null));
            setChecked(true);
          });
        setChecked(true);
      } else {
        dispatch(setLoading(false));
        console.log("no ref token found");
        dispatch(setRefetch(false));
        dispatch(setUser(null));
        setChecked(true);
      }
    }
  }, [refetch]);

  return (
    <ThemeProvider theme={WebTheme}>
      <Root checked={checked} />
    </ThemeProvider>
  );
}

export default App;
