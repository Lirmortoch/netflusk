import { useSelector, useDispatch } from "react-redux";

import { handleCloseNotification } from "../../../store/notificationReducer";
import Notification from "./Notification";
import useNotification from "./useNotification";
import { createPortal } from "react-dom";

export default function NotificationWrap({}) {
  const notification = useSelector(({ notification }) => notification);
  const dispatch = useDispatch();

  const { mounted, visible } = useNotification(notification.isSet, notification);

  const notificationClassName=`${visible ? 'open' : 'close'}`;
  const notificationClass = notificationClassName === '' ? 'notification-wrap' : `notification-wrap ${notificationClassName}`;
  
  return createPortal(
    <div className={notificationClass} >
      { mounted 
        ? (
            <Notification
              title={notification.title}
              message={notification.message}
              type={notification.type}
              closeNotification={() => dispatch(handleCloseNotification())}
            />
          )
        : null}
    </div>, 
    document.getElementById('notification')
  );
}