import React, { lazy } from "react";
import { Navigate, Route } from "react-router-dom";
import GroupIcon from "@mui/icons-material/Group";
import GridViewIcon from "@mui/icons-material/GridView";
import WysiwygIcon from '@mui/icons-material/Wysiwyg';
import FeedbackIcon from '@mui/icons-material/Feedback';
import Person3Icon from '@mui/icons-material/Person3';

//  Lazy Imports
const Dashboard = lazy(() =>
  import("../../modules/admin/dashboard/pages/Dashboard")
);
const Plans = lazy(() =>
  import("../../modules/admin/employeeManagement/pages/plans")
);
const Post = lazy(() =>
  import("../../modules/admin/Posts/Pages/Post")
);
const FeedBack = lazy(() =>
  import("../../modules/admin/feedback/pages/FeedBack")
);
const Profile = lazy(() =>
  import("../../modules/admin/Profile/Pages/Profile")
);

export const AdminRoutes = [
  <Route path="dashboard" element={<Dashboard />} />,
  <Route path="plans" element={<Plans />} />,
  <Route path="post" element={<Post />} />,
  <Route path="feedback" element={<FeedBack />} />,
  <Route path="profile" element={<Profile />} />,
  <Route path="/*" element={<Navigate replace to="/admin/dashboard" />} />,
];

export const AdminLinks = [
  { icon: GridViewIcon, title: "Dashboard", link: "/dashboard" },
  { icon: GroupIcon, title: "Plans", link: "/plans" },
  { icon: WysiwygIcon, title: "Posts", link: "/post" },
  { icon: FeedbackIcon, title: "Feedback", link: "/feedback" },
  { icon: Person3Icon, title: "Profile", link: "/profile" },
];
