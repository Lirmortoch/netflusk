import { useEffect } from "react";
import { Error, Success, Regular, InProgress } from "../Icons";

const notificationIcons = Object.freeze({
  'error': <Error />,
  'success': <Success />,
  'regular-notification': <Regular />,
  'in-progress': <InProgress />,
});

const TIMER = 5000;

export default function Notification({ title, message, type, closeNotification }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      closeNotification();
    }, TIMER);

    return () => {
      clearTimeout(timer);
    }
  }, [closeNotification])
  
  return (
    <div className={`notification ${type}`}>
      <h2 className="notification__title noti-title">
        <span className="noti-title__icon">{notificationIcons[type]}</span>
        <span className="noti-title__text">{title}</span>
      </h2>

      {message.split('\n').map((item, i) => <p key={i + item.slice(0,2)}>{item}</p>)}

      <div className="notification-wrap-actions"><button className="text-button" onClick={closeNotification}>OK</button></div>
    </div>
  );
}