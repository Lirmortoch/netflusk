import { useSelector, useDispatch } from "react-redux";

import { handleCloseNotification } from "../../../store/notificationReducer";
import Modal from "../Modal/Modal";
import Notification from "./Notification";
import useNotification from "./useNotification";

export default function NotificationWrap({}) {
  const notification = useSelector(({ notification }) => notification);
  const dispatch = useDispatch();

  const { mounted, visible } = useNotification(notification.isSet, notification);

  const modalClassName=`${visible ? 'open' : 'close'}`;
  
  return (
    <Modal 
      open={mounted} 
      modalClassName={modalClassName}>
        {(
          <Notification
            title={notification.title}
            message={notification.message}
            type={notification.type}
            closeNotification={() => dispatch(handleCloseNotification())}
          />
        )}
    </Modal>
  );
}