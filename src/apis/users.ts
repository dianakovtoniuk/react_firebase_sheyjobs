import {
  setDoc,
  updateDoc,
  doc,
  getDoc,
  getDocs,
  collection,
  onSnapshot,
  query,
} from "firebase/firestore";
import { fireDB } from "../firebaseConfig";
import {
  SetReadNotifications,
  SetUnreadNotifications,
} from "../redux/notifications";
import store from "../redux/store";
import { ActionResponse, ApiResponse, Notification, User } from "../types";
import { requireSessionUser } from "../utils/session";

export const updateUserProfile = async (payload: Partial<User>): Promise<ActionResponse> => {
  console.log(payload);
  const user = requireSessionUser();
  try {
    await updateDoc(doc(fireDB, "users", user.id), payload);
    return {
      success: true,
      message: "Profile updated successfully",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const getUserProfile = async (id: string): Promise<ApiResponse<User>> => {
  try {
    const docRef = doc(fireDB, "users", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return {
        success: true,
        data: { id: docSnap.id, ...docSnap.data() } as User,
      };
    } else {
      return {
        success: false,
        message: "No such user!",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const getAllUsers = async (): Promise<ApiResponse<User[]>> => {
  try {
    const users: User[] = [];
    const querySnapshot = await getDocs(collection(fireDB, "users"));
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() } as User);
    });
    return {
      success: true,
      data: users,
    };
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const getUserNofications = async (): Promise<ApiResponse> => {
  const user = requireSessionUser();
  try {
    const q = query(collection(fireDB, "users", user.id, "notifications"));
    onSnapshot(q, (querySnapshot) => {
      const notifications: Notification[] = [];
      querySnapshot.forEach((doc) => {
        notifications.push({ id: doc.id, ...doc.data() } as Notification);
      });

      const readNotifications = notifications.filter(
        (notification) => notification.status === "read"
      );
      const unreadNotifications = notifications.filter(
        (notification) => notification.status === "unread"
      );
      store.dispatch(SetReadNotifications(readNotifications));
      store.dispatch(SetUnreadNotifications(unreadNotifications));
    });

    return {
      success: true,
      data: undefined,
    };
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const changeNotificationStatus = async (id: string, status: Notification["status"]): Promise<ActionResponse> => {
  const user = requireSessionUser();
  try {
    await updateDoc(doc(fireDB, "users", user.id, "notifications", id), {
      status,
    });
    return {
      success: true,
      message: "Notification status changed",
    };
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};
