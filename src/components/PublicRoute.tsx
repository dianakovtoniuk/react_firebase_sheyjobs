import React from "react";
import { getSessionUser } from "../utils/session";
function PublicRoute({ children }: { children: React.ReactElement }) {
  const user = getSessionUser();
  if (user) {
    window.location.href = "/";
    return null;
  } else {
    return children;
  }
}

export default PublicRoute;
