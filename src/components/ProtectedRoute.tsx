import React from "react";
import DefaultLayout from "./DefaultLayout";
import { getSessionUser } from "../utils/session";

function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const user = getSessionUser();
  if (user) {
    return <DefaultLayout>{children}</DefaultLayout>;
  } else {
    window.location.href = "/login";
    return null;
  }
}

export default ProtectedRoute;
