export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
}

export interface User extends SessionUser {
  password?: string;
  isAdmin?: boolean;
  status?: Status;
  [key: string]: unknown;
}

export type Status = "pending" | "approved" | "rejected";

export interface JobFilters {
  location: string;
  industry: string;
  experience: string;
}

export interface JobFormValues extends JobFilters {
  title: string;
  company: string;
  salary: string;
  jobType: string;
  lastDateToApply: string;
  noticePeriod: string;
  jobDescription: string;
}

export interface Job extends JobFormValues {
  id: string;
  status: Status;
  postedByUserId: string;
  postedByUserName: string;
  postedOn: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  userId: string;
  userName: string;
  email: string;
  phoneNumber: string;
  appliedOn: string;
  status: Status;
}

export interface Notification {
  id: string;
  title: string;
  onClick: string;
  createdAt: string;
  status: "read" | "unread";
}

export type ApiResponse<T = undefined> =
  | { success: true; message?: string; data: T }
  | { success: false; message: string; data?: undefined };

export type ActionResponse =
  | { success: true; message: string }
  | { success: false; message: string };
