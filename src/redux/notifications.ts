import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Notification } from '../types';

interface NotificationsState {
    readNotifications: Notification[];
    unreadNotifications: Notification[];
    reloadNotifications: boolean;
}

const initialState: NotificationsState = {
    readNotifications: [],
    unreadNotifications: [],
    reloadNotifications: true,
};
export const notificationsSlice = createSlice({
    name: 'alert',
    initialState,
    reducers: {
        
        SetReadNotifications : (state, action: PayloadAction<Notification[]>) => {
            state.readNotifications = action.payload;
        },
        SetUnreadNotifications : (state, action: PayloadAction<Notification[]>) => {
            state.unreadNotifications = action.payload;
        },
        SetReloadNotifications : (state, action: PayloadAction<boolean>) => {
            state.reloadNotifications = action.payload;
        }
    }
})

export const {SetReadNotifications, SetUnreadNotifications , SetReloadNotifications} = notificationsSlice.actions;
export default notificationsSlice.reducer;