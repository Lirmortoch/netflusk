import { useSelector } from "react-redux";

import { handleClearNotification } from "../../../store/notificationReducer";
import Modal from "../Modal/Modal";
import Notification from "./Notification";

export default function NotificationWrap({}) {
  const notification = useSelector(({ notification }) => notification);
  
  return (
    <Modal open={notification.isSet} onClose={handleClearNotification}>
      {notification.isSet && (
        <Notification
          title={notification.title}
          message={notification.message}
          type={notification.type}
          closeNotification={handleClearNotification}
        />
      )}
    </Modal>
  );
}