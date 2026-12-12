import { configureStore } from '@reduxjs/toolkit'

import appReducer from './appReducer';
import guestSessionReducer from './guestSessionReducer';
import loginSessionReducer from './loginSessionReducer';
import notificationReducer from './notificationReducer';

const store = configureStore({
  reducer: {
    appSettings: appReducer,
    guestSession: guestSessionReducer,
    loginSession: loginSessionReducer,
    notification: notificationReducer,
  }
});

export default store;