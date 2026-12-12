import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    type: '',
    title: '',
    message: '',
    isSet: false,
  },

  reducers: {
    setNotification(state, action) {
      const newNotification = action.payload;
      return newNotification;
    },
    clearNotification(state, action) {
      return {
        type: '',
        title: '',
        message: '',
        isSet: false,
      }
    },
  },
});

const { setNotification, clearNotification } = notificationSlice.actions;

export const handleSetNotification = (notification) => {
  return (dispatch) => {
    dispatch(setNotification(notification));
  }
}
export const handleClearNotification = () => {
  return (dispatch) => {
    dispatch(clearNotification());
  }
}

export default notificationSlice.reducer;