import { configureStore } from "@reduxjs/toolkit";

import alertReducer from "./alertSlice";
import notificationsReducer from "./notifications";

const store = configureStore({
  reducer: {
    alert: alertReducer,
    notifications : notificationsReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
