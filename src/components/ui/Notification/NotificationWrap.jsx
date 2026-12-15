import { useSelector, useDispatch } from "react-redux";

import { handleClearNotification } from "../../../store/notificationReducer";
import Modal from "../Modal/Modal";
import Notification from "./Notification";
import useNotification from "./useNotification";

export default function NotificationWrap({}) {
  const notification = useSelector(({ notification }) => notification);
  const dispatch = useDispatch();

  const animationDelay = 325;
  const { mounted, visible } = useNotification(notification.isSet, animationDelay);

  const modalClassName=`${mounted ? 'open' : 'closing'}`;
  
  return (
    <Modal 
      open={mounted} 
      onClose={() => dispatch(handleClearNotification())} 
      modalClassName={modalClassName}>
        {(
          <Notification
            title={notification.title}
            message={notification.message}
            type={notification.type}
            closeNotification={() => dispatch(handleClearNotification())}
          />
        )}
    </Modal>
  );
}