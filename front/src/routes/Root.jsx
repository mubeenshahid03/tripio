import React, { lazy, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SuspenseLoader from "../components/loader/SuspenseLoader";
import { useSelector } from "react-redux";
// layouts
import AuthLayout from "../modules/auth/Layout";
//routers
import AdminRouter from "./admin/adminRouter";
import ChatRouter from "./chat/chatRouter";
import PersonalDetails from "../modules/auth/pages/PersonalDetails";
import PostRouter from "../routes/posts/PostRouter";
//components
const Login = lazy(() => import("../modules/auth/pages/Login"));
const ForgetPassword = lazy(() =>
  import("../modules/auth/pages/ForgetPassword")
);
const VerifyCode = lazy(() => import("../modules/auth/pages/VerifyCode"));
const SetPassword = lazy(() => import("../modules/auth/pages/SetPassword"));
const SignUp = lazy(() => import("../modules/auth/pages/SignUp"));
const Interest = lazy(() => import("../modules/auth/pages/Interest"));

function Root({ checked }) {
  const { user } = useSelector(({ auth }) => auth);

  return (
    <BrowserRouter>
      <React.Suspense fallback={<SuspenseLoader />}>
        {checked ? (
          <>
            {user && (
              <Routes>
                <Route path="/admin/*" element={<AdminRouter />} />
                <Route path="/chat/*" element={<ChatRouter />} />
                <Route path="/post/*" element={<PostRouter />} />
                <Route path="/*" element={<Navigate replace to="/post" />} />
              </Routes>
            )}
            {!user && (
              <Routes>
                <Route path="/auth" element={<AuthLayout />}>
                  <Route
                    index
                    element={<Navigate replace to="/auth/login" />}
                  />
                  <Route path="login" element={<Login />} />
                  <Route path="forget-password" element={<ForgetPassword />} />
                  <Route path="verify-code" element={<VerifyCode />} />
                  <Route path="set-password" element={<SetPassword />} />
                  <Route path="signup" element={<SignUp />} />
                  <Route path="interest" element={<Interest />} />
                  <Route
                    path="personal-details"
                    element={<PersonalDetails />}
                  />
                </Route>
                <Route path="/*" element={<Navigate replace to="/auth" />} />
              </Routes>
            )}
          </>
        ) : null}
      </React.Suspense>
    </BrowserRouter>
  );
}

export default Root;
