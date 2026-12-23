import { SessionUser } from "../types";

export const getSessionUser = (): SessionUser | null =>
  JSON.parse(localStorage.getItem("user") || "null");

export const requireSessionUser = (): SessionUser => {
  const user = getSessionUser();
  if (!user) throw new Error("User is not logged in");
  return user;
};
